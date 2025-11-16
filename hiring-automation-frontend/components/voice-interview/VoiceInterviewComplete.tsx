"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiCheck, FiDownload, FiStar, FiArrowRight } from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useLocale } from "@/contexts/LocaleContext";
import confetti from "canvas-confetti";

interface InterviewResponse {
  questionId: number;
  question: string;
  audioBlob?: Blob;
  transcript: string;
  duration: number;
  timestamp: number;
  score?: number;
  feedback?: string;
}

interface VoiceInterviewCompleteProps {
  responses: InterviewResponse[];
  candidateName: string;
  onBackToDashboard: () => void;
}

// Utility function to strip markdown formatting
const stripMarkdown = (text: string): string => {
  if (!text) return "";
  
  return text
    // Remove bold/italic markdown (**text**, *text*, __text__, _text_)
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/__([^_]+)__/g, "$1")
    .replace(/_([^_]+)_/g, "$1")
    // Remove code blocks (```code```, `code`)
    .replace(/```[\s\S]*?```/g, "")
    .replace(/`([^`]+)`/g, "$1")
    // Remove headers (# Header, ## Header)
    .replace(/^#{1,6}\s+(.+)$/gm, "$1")
    // Remove links [text](url)
    .replace(/\[([^\]]+)\]\([^\)]+\)/g, "$1")
    // Remove images ![alt](url)
    .replace(/!\[([^\]]*)\]\([^\)]+\)/g, "$1")
    // Remove horizontal rules (---, ***)
    .replace(/^[-*]{3,}$/gm, "")
    // Remove list markers (- item, * item, 1. item)
    .replace(/^[\s]*[-*+]\s+/gm, "")
    .replace(/^\d+\.\s+/gm, "")
    // Clean up extra whitespace
    .replace(/\n{3,}/g, "\n\n")
    .trim();
};

export const VoiceInterviewComplete: React.FC<VoiceInterviewCompleteProps> = ({
  responses,
  candidateName,
  onBackToDashboard,
}) => {
  const { locale } = useLocale();
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    // Trigger confetti animation
    const duration = 2000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval: any = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ["#0066CC", "#3385D6", "#EC4899"],
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ["#0066CC", "#3385D6", "#EC4899"],
      });
    }, 250);

    setShowConfetti(true);

    return () => clearInterval(interval);
  }, []);

  const translations = {
    en: {
      title: "Great Job!",
      subtitle: "Your responses will be reviewed in 24-48 hours. Expect an email if shortlisted.",
      overallScore: "Overall Score",
      strengths: "Strengths",
      leadership: "Leadership",
      communication: "Communication",
      problemSolving: "Problem Solving",
      nextSteps: "Next Steps",
      backToDashboard: "Back to Dashboard",
      downloadTranscript: "Download Transcript",
      rateExperience: "How was this experience?",
      submit: "Submit",
    },
    ar: {
      title: "عمل رائع!",
      subtitle: "سيتم مراجعة إجاباتك خلال 24-48 ساعة. توقع بريدًا إلكترونيًا إذا تم اختيارك.",
      overallScore: "النتيجة الإجمالية",
      strengths: "نقاط القوة",
      leadership: "القيادة",
      communication: "التواصل",
      problemSolving: "حل المشكلات",
      nextSteps: "الخطوات التالية",
      backToDashboard: "العودة إلى لوحة التحكم",
      downloadTranscript: "تحميل النص",
      rateExperience: "كيف كانت هذه التجربة؟",
      submit: "إرسال",
    },
  };

  const t_voice = translations[locale];

  // Calculate actual overall score from responses
  const calculateOverallScore = () => {
    if (!responses || responses.length === 0) return 0;
    const validScores = responses
      .map(r => r.score)
      .filter(score => score !== undefined && score !== null && !isNaN(score));
    
    if (validScores.length === 0) return 0;
    
    const sum = validScores.reduce((acc, score) => acc + score, 0);
    const average = sum / validScores.length;
    return Math.round(average * 10); // Convert to 0-100 scale
  };

  const overallScore = calculateOverallScore();
  
  // Extract strengths from feedback (AI-generated, not dummy)
  const extractStrengths = () => {
    const strengthsSet = new Set<string>();
    
    responses.forEach(response => {
      const feedback = response.feedback || "";
      const feedbackLower = feedback.toLowerCase();
      
      // Look for mentioned strengths in feedback
      if (feedbackLower.includes("leadership") || feedbackLower.includes("led") || feedbackLower.includes("manage")) {
        strengthsSet.add(t_voice.leadership);
      }
      if (feedbackLower.includes("communication") || feedbackLower.includes("communicate") || feedbackLower.includes("explain")) {
        strengthsSet.add(t_voice.communication);
      }
      if (feedbackLower.includes("problem") || feedbackLower.includes("solve") || feedbackLower.includes("solution")) {
        strengthsSet.add(t_voice.problemSolving);
      }
      if (feedbackLower.includes("technical") || feedbackLower.includes("code") || feedbackLower.includes("develop")) {
        strengthsSet.add("Technical Skills");
      }
      if (feedbackLower.includes("team") || feedbackLower.includes("collaborat")) {
        strengthsSet.add("Teamwork");
      }
    });
    
    // If no strengths found, use default based on scores
    if (strengthsSet.size === 0) {
      return [
        { label: t_voice.leadership, icon: FiStar },
        { label: t_voice.communication, icon: FiStar },
        { label: t_voice.problemSolving, icon: FiStar },
      ];
    }
    
    return Array.from(strengthsSet).slice(0, 3).map(label => ({
      label,
      icon: FiStar
    }));
  };

  const strengths = extractStrengths();

  const handleDownloadTranscript = () => {
    const transcriptText = responses
      .map((r, i) => `Question ${i + 1}: ${r.question}\n\nAnswer: ${r.transcript}\n\n`)
      .join("\n---\n\n");

    const blob = new Blob([transcriptText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `voice-interview-transcript-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-3xl"
      >
        <Card padding="xl" className="relative overflow-hidden">
          {/* Gradient Background */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-primary/10 via-primary-light/10 to-pink-50 rounded-full -mr-48 -mt-48"></div>

          <div className="relative z-10">
            {/* Success Icon */}
            <div className="flex justify-center mb-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="w-24 h-24 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-lg"
              >
                <FiCheck className="text-5xl text-white" />
              </motion.div>
            </div>

            {/* Title */}
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white text-center mb-4">
              {t_voice.title}
            </h2>

            {/* Subtitle */}
            <p className="text-base text-gray-600 dark:text-gray-400 text-center mb-8 leading-relaxed">
              {t_voice.subtitle}
            </p>

            {/* Overall Score */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary via-primary-light to-pink-500 flex items-center justify-center shadow-xl">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-white">{overallScore}</div>
                    <div className="text-sm text-white/80">/ 100</div>
                  </div>
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <FiCheck className="text-white text-sm" />
                </div>
              </div>
            </div>

            {/* Strengths */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-center">
                {t_voice.strengths}
              </h3>
              <div className="flex flex-wrap justify-center gap-3">
                {strengths.map((strength, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="px-4 py-2 bg-gradient-to-r from-primary/10 via-primary-light/10 to-pink-50 rounded-full border border-primary/20 flex items-center gap-2"
                  >
                    <strength.icon className="text-primary" />
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {strength.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Detailed Feedback Section - Show AI-generated feedback */}
            {responses && responses.length > 0 && (
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-center">
                  Detailed Feedback
                </h3>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {responses.map((response, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-semibold text-gray-900 dark:text-white">
                          Question {index + 1}
                        </h4>
                        {response.score !== undefined && (
                          <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                            Score: {response.score}/10
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2 line-clamp-2">
                        {response.question}
                      </p>
                      {response.feedback && response.feedback.trim().length > 0 ? (
                        <div className="mt-2">
                          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">AI Feedback:</p>
                          <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                            {stripMarkdown(response.feedback)}
                          </p>
                        </div>
                      ) : (
                        <p className="text-xs text-gray-400 italic mt-2">No feedback available</p>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="space-y-3">
              <Button
                size="lg"
                onClick={onBackToDashboard}
                className="w-full bg-gradient-to-r from-primary via-primary-light to-pink-500 hover:from-primary-dark hover:via-primary hover:to-pink-600 text-white border-0"
              >
                {t_voice.backToDashboard}
                <FiArrowRight className="ml-2" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={handleDownloadTranscript}
                className="w-full"
              >
                <FiDownload className="mr-2" />
                {t_voice.downloadTranscript}
              </Button>
            </div>

            {/* Rating */}
            <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-600 dark:text-gray-400 text-center mb-3">
                {t_voice.rateExperience}
              </p>
              <div className="flex justify-center gap-2">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <button
                    key={rating}
                    className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-primary/10 dark:hover:bg-primary/20 flex items-center justify-center transition-colors"
                  >
                    <FiStar className="text-gray-400 hover:text-primary" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

