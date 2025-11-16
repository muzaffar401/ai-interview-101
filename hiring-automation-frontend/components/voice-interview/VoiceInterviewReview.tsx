"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { FiPlay, FiPause, FiRotateCcw, FiCheck, FiX } from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { WaveformVisualizer } from "./WaveformVisualizer";
import { useLocale } from "@/contexts/LocaleContext";

interface InterviewResponse {
  questionId: number;
  question: string;
  audioBlob?: Blob;
  transcript: string;
  duration: number;
  timestamp: number;
}

interface VoiceInterviewReviewProps {
  questionIndex: number;
  response: InterviewResponse;
  onComplete: (updated: InterviewResponse) => void;
  onBack: () => void;
}

export const VoiceInterviewReview: React.FC<VoiceInterviewReviewProps> = ({
  questionIndex,
  response,
  onComplete,
  onBack,
}) => {
  const { locale } = useLocale();
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackTime, setPlaybackTime] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Load audio from localStorage
    const savedAudio = localStorage.getItem(`voiceInterview_audio_${questionIndex}`);
    if (savedAudio) {
      setAudioUrl(savedAudio);
    } else if (response.audioBlob) {
      const url = URL.createObjectURL(response.audioBlob);
      setAudioUrl(url);
    }

    return () => {
      if (audioUrl && audioUrl.startsWith("blob:")) {
        URL.revokeObjectURL(audioUrl);
      }
    };
  }, [questionIndex, response.audioBlob]);

  const handlePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setPlaybackTime(audioRef.current.currentTime);
    }
  };

  const handleKeep = () => {
    onComplete(response);
  };

  const handleRedo = () => {
    onBack();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const translations = {
    en: {
      title: "Review Response",
      question: "Question",
      transcript: "Transcript",
      sentiment: "Sentiment",
      clarity: "Clarity",
      confident: "Confident",
      lowFillers: "Low fillers detected",
      keep: "Keep Response",
      redo: "Redo Recording",
      back: "Back",
    },
    ar: {
      title: "مراجعة الإجابة",
      question: "السؤال",
      transcript: "النص",
      sentiment: "المشاعر",
      clarity: "الوضوح",
      confident: "واثق",
      lowFillers: "تم اكتشاف كلمات حشو قليلة",
      keep: "الاحتفاظ بالإجابة",
      redo: "إعادة التسجيل",
      back: "رجوع",
    },
  };

  const t_voice = translations[locale];

  // Mock scores
  const sentimentScore = 85;
  const clarityScore = 90;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-6xl"
      >
        <Card padding="xl" className="bg-white dark:bg-gray-800">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {t_voice.title} {questionIndex + 1}/5
            </h2>
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              <FiX className="text-xl text-gray-500" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left: Audio Player */}
            <div>
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
                {t_voice.question}
              </h3>
              <p className="text-base text-gray-900 dark:text-white mb-6">
                {response.question}
              </p>

              {audioUrl && (
                <>
                  <div className="mb-4">
                    <WaveformVisualizer
                      isPlaying={isPlaying}
                      height={200}
                    />
                  </div>

                  <div className="flex items-center gap-4 mb-4">
                    <Button
                      variant="outline"
                      onClick={handlePlay}
                      className="flex items-center gap-2"
                    >
                      {isPlaying ? (
                        <>
                          <FiPause />
                          Pause
                        </>
                      ) : (
                        <>
                          <FiPlay />
                          Play
                        </>
                      )}
                    </Button>
                    <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                      <div
                        className="h-full bg-gradient-to-r from-primary via-primary-light to-pink-500 rounded-full transition-all"
                        style={{
                          width: audioRef.current
                            ? `${(playbackTime / audioRef.current.duration) * 100}%`
                            : "0%",
                        }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-500 dark:text-gray-400 font-mono">
                      {formatTime(playbackTime)} / {formatTime(response.duration)}
                    </span>
                  </div>

                  <audio
                    ref={audioRef}
                    src={audioUrl}
                    onTimeUpdate={handleTimeUpdate}
                    onEnded={() => setIsPlaying(false)}
                    onLoadedMetadata={() => {
                      if (audioRef.current) {
                        setPlaybackTime(0);
                      }
                    }}
                  />
                </>
              )}
            </div>

            {/* Right: Transcript & Scores */}
            <div>
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
                {t_voice.transcript}
              </h3>
              <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 mb-6 max-h-64 overflow-y-auto">
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                  {response.transcript || "No transcript available"}
                </p>
              </div>

              {/* Scores */}
              <div className="space-y-4 mb-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                      {t_voice.sentiment}
                    </span>
                    <span className="text-sm font-bold text-green-600 dark:text-green-400">
                      {sentimentScore}%
                    </span>
                  </div>
                  <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-green-500 rounded-full transition-all"
                      style={{ width: `${sentimentScore}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {t_voice.confident}
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                      {t_voice.clarity}
                    </span>
                    <span className="text-sm font-bold text-primary">
                      {clarityScore}%
                    </span>
                  </div>
                  <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary via-primary-light to-pink-500 rounded-full transition-all"
                      style={{ width: `${clarityScore}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {t_voice.lowFillers}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={handleRedo}
                  className="flex-1"
                >
                  <FiRotateCcw className="mr-2" />
                  {t_voice.redo}
                </Button>
                <Button
                  onClick={handleKeep}
                  className="flex-1 bg-gradient-to-r from-primary via-primary-light to-pink-500 hover:from-primary-dark hover:via-primary hover:to-pink-600 text-white border-0"
                >
                  <FiCheck className="mr-2" />
                  {t_voice.keep}
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

