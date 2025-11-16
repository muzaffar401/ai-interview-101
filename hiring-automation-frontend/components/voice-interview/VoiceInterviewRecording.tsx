"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiMic,
  FiPause,
  FiPlay,
  FiSquare,
  FiCheck,
  FiSkipForward,
  FiX,
} from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { WaveformVisualizer } from "./WaveformVisualizer";
import { useLocale } from "@/contexts/LocaleContext";
import { cn } from "@/lib/utils";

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
  onComplete: (response: InterviewResponse) => void;
  onReview: (index: number) => void;
  onSkip: () => void;
  previousResponses: InterviewResponse[];
}

// Predefined questions
const QUESTIONS = [
  {
    id: 1,
    en: "Tell me about a time you led a team in a crisis situation.",
    ar: "أخبرني عن وقت قادت فيه فريقًا في موقف أزمة.",
    hint: {
      en: "Aim for 1-2 minutes. Example: Ship delay in storm, crew coordination.",
      ar: "استهدف 1-2 دقيقة. مثال: تأخير السفينة في العاصفة، تنسيق الطاقم.",
    },
  },
  {
    id: 2,
    en: "Describe a challenging project where you had to work with limited resources.",
    ar: "صف مشروعًا صعبًا كان عليك العمل فيه بموارد محدودة.",
    hint: {
      en: "Focus on how you overcame constraints and delivered results.",
      ar: "ركز على كيفية التغلب على القيود وتحقيق النتائج.",
    },
  },
  {
    id: 3,
    en: "How do you handle conflicts between team members?",
    ar: "كيف تتعامل مع النزاعات بين أعضاء الفريق؟",
    hint: {
      en: "Share a specific example with the STAR method.",
      ar: "شارك مثالًا محددًا باستخدام طريقة STAR.",
    },
  },
  {
    id: 4,
    en: "What motivates you in your professional career?",
    ar: "ما الذي يحفزك في مسيرتك المهنية؟",
    hint: {
      en: "Be authentic and connect to the role you're applying for.",
      ar: "كن صادقًا واربط ذلك بالدور الذي تتقدم له.",
    },
  },
  {
    id: 5,
    en: "Tell me about your experience with safety protocols and compliance.",
    ar: "أخبرني عن خبرتك في بروتوكولات السلامة والامتثال.",
    hint: {
      en: "Highlight specific certifications or training you've completed.",
      ar: "سلط الضوء على الشهادات أو التدريبات المحددة التي أكملتها.",
    },
  },
];

export const VoiceInterviewRecording: React.FC<VoiceInterviewRecordingProps> = ({
  questionIndex,
  onComplete,
  onReview,
  onSkip,
  previousResponses,
}) => {
  const { locale } = useLocale();
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [transcript, setTranscript] = useState("");
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioLevel, setAudioLevel] = useState(0);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recognitionRef = useRef<any>(null);
  const timerRef = useRef<NodeJS.Timeout>();
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationFrameRef = useRef<number>();
  const streamRef = useRef<MediaStream | null>(null);

  // Safety check for questionIndex
  const safeQuestionIndex = Math.min(questionIndex, QUESTIONS.length - 1);
  const currentQuestion = QUESTIONS[safeQuestionIndex];
  
  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-gray-900 dark:bg-gray-950 flex items-center justify-center">
        <div className="text-white">Error: Question not found</div>
      </div>
    );
  }
  
  const questionText = locale === "ar" ? currentQuestion.ar : currentQuestion.en;
  const hintText = locale === "ar" ? currentQuestion.hint.ar : currentQuestion.hint.en;
  const totalQuestions = QUESTIONS.length;
  const progress = ((safeQuestionIndex + 1) / totalQuestions) * 100;

  // Initialize speech recognition
  useEffect(() => {
    if (typeof window !== "undefined" && "webkitSpeechRecognition" in window) {
      const SpeechRecognition =
        (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = locale === "ar" ? "ar-SA" : "en-US";

      recognitionRef.current.onresult = (event: any) => {
        let interimTranscript = "";
        let finalTranscript = transcript;

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript + " ";
          } else {
            interimTranscript += transcript;
          }
        }

        setTranscript(finalTranscript + interimTranscript);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error("Speech recognition error:", event.error);
      };
    }
  }, [locale, transcript]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      
      // Setup audio context for visualization
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      audioContextRef.current = audioContext;
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 2048; // Higher FFT size for better frequency resolution
      analyser.smoothingTimeConstant = 0.8; // Smooth transitions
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
        const blob = new Blob(audioChunksRef.current, { type: "audio/webm" });
        
        // Save to localStorage first
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64Audio = reader.result as string;
          localStorage.setItem(`voiceInterview_audio_${questionIndex}`, base64Audio);
          setAudioBlob(blob);
        };
        reader.readAsDataURL(blob);
        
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

      // Start speech recognition
      if (recognitionRef.current) {
        recognitionRef.current.start();
      }

      // Start timer
      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);

      // Start audio level monitoring (for other uses, waveform uses analyser directly)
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
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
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
      if (recognitionRef.current) {
        recognitionRef.current.start();
      }
      // Restart timer
      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
      // Restart audio level monitoring
      const updateAudioLevel = () => {
        if (!analyserRef.current || !isRecording || isPaused) return;

        const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
        analyserRef.current.getByteFrequencyData(dataArray);
        const average = dataArray.reduce((a, b) => a + b) / dataArray.length;
        setAudioLevel(average / 255);

        if (isRecording && !isPaused) {
          animationFrameRef.current = requestAnimationFrame(updateAudioLevel);
        }
      };
      updateAudioLevel();
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setIsPaused(false);
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    }
  };

  const handleSubmit = () => {
    if (!audioBlob) {
      // Wait for audio blob to be ready
      setTimeout(() => {
        if (audioBlob) {
          submitResponse();
        }
      }, 500);
      return;
    }
    submitResponse();
  };

  const submitResponse = () => {
    const response: InterviewResponse = {
      questionId: currentQuestion.id,
      question: questionText,
      audioBlob: audioBlob || undefined,
      transcript: transcript || "No transcript available",
      duration: recordingTime,
      timestamp: Date.now(),
    };

    onComplete(response);
    
    // Reset state
    setTranscript("");
    setRecordingTime(0);
    setAudioBlob(null);
    setAudioLevel(0);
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
      if (recognitionRef.current) {
        recognitionRef.current.stop();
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
                    {questionText}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{hintText}</p>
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
                {audioBlob && (
                  <Button
                    size="lg"
                    onClick={handleSubmit}
                    className="bg-gradient-to-r from-primary via-primary-light to-pink-500 hover:from-primary-dark hover:via-primary hover:to-pink-600 text-white border-0"
                  >
                    <FiCheck className="mr-2" />
                    Submit & Next
                  </Button>
                )}
              </>
            )}
          </div>

          {/* Skip Button */}
          {!isRecording && questionIndex < totalQuestions - 1 && (
            <button
              onClick={onSkip}
              className="mt-4 text-sm text-gray-400 hover:text-gray-300 flex items-center gap-2"
            >
              <FiSkipForward />
              Skip (1 skip left)
            </button>
          )}
        </div>

        {/* Right: Transcript Sidebar */}
        <div className="w-80 bg-gray-800 dark:bg-gray-900 border-l border-gray-700 p-6 overflow-y-auto">
          <h4 className="text-sm font-semibold text-gray-300 mb-4">Live Transcript</h4>
          <div className="space-y-4">
            {previousResponses.map((response, index) => (
              <div
                key={index}
                className="p-3 bg-gray-700 dark:bg-gray-800 rounded-lg cursor-pointer hover:bg-gray-600 dark:hover:bg-gray-700 transition-colors"
                onClick={() => onReview(index)}
              >
                <div className="text-xs text-gray-400 mb-1">Q{index + 1}</div>
                <div className="text-sm text-gray-300 line-clamp-3">
                  {response.transcript || "No transcript"}
                </div>
              </div>
            ))}
            {(isRecording || (audioBlob && transcript)) && (
              <div className="p-3 bg-primary/10 border border-primary/30 rounded-lg">
                <div className="text-xs text-primary mb-1">
                  Q{questionIndex + 1} {isRecording ? "(Recording...)" : "(Completed)"}
                </div>
                <div className="text-sm text-gray-300">
                  {transcript || (
                    <span className="text-gray-500 italic">Waiting for speech...</span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

