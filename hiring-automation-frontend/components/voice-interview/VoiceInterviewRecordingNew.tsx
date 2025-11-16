"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FiMic,
  FiPause,
  FiPlay,
  FiSquare,
  FiCheck,
  FiSkipForward,
} from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { WaveformVisualizer } from "./WaveformVisualizer";
import { useLocale } from "@/contexts/LocaleContext";
import { interviewService, InterviewQuestion } from "@/lib/api/services/interview.service";
import toast from "react-hot-toast";

interface InterviewResponse {
  questionId: number;
  question: string;
  audioBlob?: Blob;
  transcript: string;
  duration: number;
  timestamp: number;
}

interface VoiceInterviewRecordingProps {
  questionIndex: number;
  question: InterviewQuestion | null;
  onComplete: (response: InterviewResponse) => void;
  onReview: (index: number) => void;
  onSkip: () => void;
  previousResponses: InterviewResponse[];
  totalQuestions: number;
  candidateId: string;
  isProcessing: boolean;
}

export const VoiceInterviewRecording: React.FC<VoiceInterviewRecordingProps> = ({
  questionIndex,
  question,
  onComplete,
  onReview,
  onSkip,
  previousResponses,
  totalQuestions,
  candidateId,
  isProcessing,
}) => {
  // Safety check: if question is undefined, show loading or error
  if (!question) {
    return (
      <div className="min-h-screen bg-gray-900 dark:bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-300">Loading question...</p>
        </div>
      </div>
    );
  }
  const { locale } = useLocale();
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioLevel, setAudioLevel] = useState(0);
  const [isTranscribing, setIsTranscribing] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout>();
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationFrameRef = useRef<number>();
  const streamRef = useRef<MediaStream | null>(null);

  const progress = ((questionIndex + 1) / totalQuestions) * 100;

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      
      // Setup audio context for visualization
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      audioContextRef.current = audioContext;
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 2048;
      analyser.smoothingTimeConstant = 0.8;
      analyserRef.current = analyser;
      const source = audioContext.createMediaStreamSource(stream);
      source.connect(analyser);

      // Setup MediaRecorder
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: "audio/wav" });
        setAudioBlob(blob);
        
        if (streamRef.current) {
          streamRef.current.getTracks().forEach((track) => track.stop());
          streamRef.current = null;
        }
        if (audioContextRef.current) {
          audioContextRef.current.close();
          audioContextRef.current = null;
        }
        if (analyserRef.current) {
          analyserRef.current = null;
        }
      };

      mediaRecorder.start();
      setIsRecording(true);
      setIsPaused(false);

      // Start timer
      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);

      // Start audio level monitoring
      const updateAudioLevel = () => {
        if (!analyserRef.current || !isRecording) return;

        const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
        analyserRef.current.getByteFrequencyData(dataArray);
        const average = dataArray.reduce((a, b) => a + b) / dataArray.length;
        setAudioLevel(average / 255);

        if (isRecording && !isPaused) {
          animationFrameRef.current = requestAnimationFrame(updateAudioLevel);
        }
      };
      updateAudioLevel();
    } catch (error) {
      console.error("Error starting recording:", error);
      alert("Could not access microphone. Please check permissions.");
    }
  };

  const pauseRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.pause();
      setIsPaused(true);
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    }
  };

  const resumeRecording = () => {
    if (mediaRecorderRef.current && isPaused) {
      mediaRecorderRef.current.resume();
      setIsPaused(false);
      // Restart timer
      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setIsPaused(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    }
  };

  const handleSubmit = async () => {
    if (!audioBlob) {
      toast.error("No audio recorded");
      return;
    }

    // Check audio blob size instead of time (more reliable)
    if (audioBlob.size < 10000) { // Less than ~10KB might be too short
      toast.error("Audio recording seems too short. Please record a longer answer.");
      return;
    }

    setIsTranscribing(true);
    try {
      // Step 1: Transcribe audio using backend
      toast.loading("Transcribing your answer...", { id: "transcribe" });
      const transcriptionResult = await interviewService.transcribeAudio(
        candidateId,
        question.question_id,
        audioBlob
      );
      
      // Validate transcript is not empty
      if (!transcriptionResult.transcript || transcriptionResult.transcript.trim().length < 10) {
        toast.error("Transcription too short. Please speak clearly and try again.");
        setIsTranscribing(false);
        return;
      }
      
      toast.success("Transcription complete!", { id: "transcribe" });

      // Step 2: Create response object with transcript
      const response: InterviewResponse = {
        questionId: question?.question_id || questionIndex + 1,
        question: question?.question_text || "Unknown question",
        audioBlob: audioBlob,
        transcript: transcriptionResult.transcript,
        duration: recordingTime,
        timestamp: Date.now(),
      };

      // Step 3: Reset recording state BEFORE calling onComplete
      // This ensures the UI updates before evaluation starts
      setAudioBlob(null);
      setRecordingTime(0);
      setAudioLevel(0);
      setIsTranscribing(false);

      // Step 4: Call onComplete which will trigger evaluation
      // Evaluation happens in the parent component after transcription is complete
      onComplete(response);
    } catch (error: any) {
      console.error("Transcription error:", error);
      toast.error(error.message || "Failed to transcribe audio");
      setIsTranscribing(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      if (mediaRecorderRef.current) {
        mediaRecorderRef.current.stop();
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 dark:bg-gray-950 flex flex-col">
      {/* Header */}
      <div className="bg-gray-800 dark:bg-gray-900 border-b border-gray-700 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="text-xl font-bold bg-gradient-to-r from-primary via-primary-light to-pink-500 bg-clip-text text-transparent">
              GulfHire AI
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-300">
                Question {questionIndex + 1}/{totalQuestions}
              </span>
              <div className="w-32 h-2 bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary via-primary-light to-pink-500 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          </div>
          {isRecording && (
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-300 font-mono">{formatTime(recordingTime)}</span>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex">
        {/* Left: Question & Recording Area */}
        <div className="flex-1 flex flex-col items-center justify-center p-8 max-w-4xl mx-auto">
          {/* Question Bubble */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full mb-8"
          >
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary via-primary-light to-pink-500 flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-lg">AI</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {question?.question_text || "Question loading..."}
                  </h3>
                  {question?.hint && (
                    <p className="text-sm text-gray-600 dark:text-gray-400">{question.hint}</p>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Waveform */}
          <div className="w-full mb-8">
            <WaveformVisualizer
              isRecording={isRecording && !isPaused}
              analyserNode={analyserRef.current}
              height={300}
            />
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4">
            {!isRecording ? (
              <Button
                size="lg"
                onClick={startRecording}
                disabled={isProcessing || isTranscribing}
                className="bg-gradient-to-r from-primary via-primary-light to-pink-500 hover:from-primary-dark hover:via-primary hover:to-pink-600 text-white border-0 px-8"
              >
                <FiMic className="mr-2" />
                Start Recording
              </Button>
            ) : (
              <>
                {isPaused ? (
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={resumeRecording}
                    className="border-orange-500 text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900/20"
                  >
                    <FiPlay className="mr-2" />
                    Resume
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={pauseRecording}
                    className="border-orange-500 text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900/20"
                  >
                    <FiPause className="mr-2" />
                    Pause
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="lg"
                  onClick={stopRecording}
                  className="border-red-500 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                  <FiSquare className="mr-2" />
                  Stop
                </Button>
              </>
            )}
            {audioBlob && !isRecording && (
              <Button
                size="lg"
                onClick={handleSubmit}
                disabled={isProcessing || isTranscribing}
                className="bg-gradient-to-r from-primary via-primary-light to-pink-500 hover:from-primary-dark hover:via-primary hover:to-pink-600 text-white border-0"
              >
                {isTranscribing ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Transcribing...
                  </>
                ) : (
                  <>
                    <FiCheck className="mr-2" />
                    Submit & Next
                  </>
                )}
              </Button>
            )}
          </div>

          {/* Skip Button */}
          {!isRecording && questionIndex < totalQuestions - 1 && !audioBlob && (
            <button
              onClick={onSkip}
              disabled={isProcessing}
              className="mt-4 text-sm text-gray-400 hover:text-gray-300 flex items-center gap-2 disabled:opacity-50"
            >
              <FiSkipForward />
              Skip this question
            </button>
          )}
        </div>

        {/* Right: Previous Responses Sidebar */}
        <div className="w-80 bg-gray-800 dark:bg-gray-900 border-l border-gray-700 p-6 overflow-y-auto">
          <h4 className="text-sm font-semibold text-gray-300 mb-4">Previous Answers</h4>
          <div className="space-y-4">
            {previousResponses.map((response, index) => (
              <div
                key={index}
                className="p-3 bg-gray-700 dark:bg-gray-800 rounded-lg cursor-pointer hover:bg-gray-600 dark:hover:bg-gray-700 transition-colors"
                onClick={() => onReview(index)}
              >
                <div className="text-xs text-gray-400 mb-1">
                  Q{index + 1} {response.score !== undefined && `• Score: ${response.score}/10`}
                </div>
                <div className="text-sm text-gray-300 line-clamp-2 mb-2">
                  {response.transcript || "No transcript"}
                </div>
                {/* Don't show feedback during interview - only show after completion */}
                {response.score !== undefined ? (
                  <div className="text-xs text-gray-400 border-t border-gray-600 pt-2 mt-2">
                    ✓ Evaluated
                  </div>
                ) : (
                  <div className="text-xs text-gray-500 border-t border-gray-600 pt-2 mt-2">
                    Pending evaluation
                  </div>
                )}
              </div>
            ))}
            {previousResponses.length === 0 && (
              <div className="text-sm text-gray-500 text-center py-4">
                No previous answers yet
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

