"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiMic, FiCheck, FiPlay, FiUpload, FiFileText } from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { MicTest } from "./MicTest";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useLocale } from "@/contexts/LocaleContext";

interface VoiceInterviewWelcomeProps {
  onSetupComplete: (resumeFile: File, jobDescription: string, maxQuestions: number) => void;
  onStart?: () => void;
  isProcessing: boolean;
  mode: "setup" | "ready";
  candidateName?: string;
  maxQuestions?: number;
}

export const VoiceInterviewWelcome: React.FC<VoiceInterviewWelcomeProps> = ({
  onSetupComplete,
  onStart,
  isProcessing,
  mode,
  candidateName,
  maxQuestions: questionCount,
}) => {
  const { locale } = useLocale();
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [maxQuestions, setMaxQuestions] = useState(5);
  const [micTested, setMicTested] = useState(false);
  const [showMicTest, setShowMicTest] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.type === "application/pdf") {
        setResumeFile(file);
      } else {
        alert("Please upload a PDF file");
      }
    }
  };

  const handleSubmit = () => {
    if (!resumeFile) {
      alert("Please upload your resume");
      return;
    }
    if (!jobDescription.trim()) {
      alert("Please enter a job description");
      return;
    }
    onSetupComplete(resumeFile, jobDescription, maxQuestions);
  };

  const translations = {
    en: {
      // Setup Mode
      setupTitle: "AI Interview Setup",
      setupSubtitle: "Upload your resume and provide job details to start your AI-powered interview",
      uploadResume: "Upload Resume (PDF)",
      resumeUploaded: "Resume uploaded successfully",
      jobDescLabel: "Job Description",
      jobDescPlaceholder: "Paste the job description here...",
      questionsLabel: "Number of Questions",
      continueBtn: "Continue to Interview",
      
      // Ready Mode
      title: `Ready for Your Voice Interview?`,
      subtitle: `Answer questions about your skills. No rush – pause anytime.`,
      progress: "0/{count} Questions",
      testMic: "Test Your Microphone",
      tips: "Tips for Success",
      tip1: "Speak clearly in English or Arabic",
      tip2: "Use STAR: Situation, Task, Action, Result",
      tip3: "Find a quiet space with neutral background",
      tip4: "Take your time – no rush",
      begin: "Begin Interview",
      needHelp: "Need help?",
      support: "Support",
    },
    ar: {
      // Setup Mode
      setupTitle: "إعداد المقابلة الذكية",
      setupSubtitle: "قم بتحميل سيرتك الذاتية وقدم تفاصيل الوظيفة لبدء مقابلتك بالذكاء الاصطناعي",
      uploadResume: "تحميل السيرة الذاتية (PDF)",
      resumeUploaded: "تم تحميل السيرة الذاتية بنجاح",
      jobDescLabel: "وصف الوظيفة",
      jobDescPlaceholder: "الصق وصف الوظيفة هنا...",
      questionsLabel: "عدد الأسئلة",
      continueBtn: "المتابعة إلى المقابلة",
      
      // Ready Mode
      title: "هل أنت مستعد لمقابلتك الصوتية؟",
      subtitle: "أجب على أسئلة حول مهاراتك. لا توجد مشكلة – يمكنك التوقف في أي وقت.",
      progress: "0/{count} أسئلة",
      testMic: "اختبار الميكروفون",
      tips: "نصائح للنجاح",
      tip1: "تحدث بوضوح باللغة الإنجليزية أو العربية",
      tip2: "استخدم STAR: الموقف، المهمة، الإجراء، النتيجة",
      tip3: "ابحث عن مكان هادئ بخلفية محايدة",
      tip4: "خذ وقتك – لا توجد مشكلة",
      begin: "بدء المقابلة",
      needHelp: "تحتاج مساعدة؟",
      support: "الدعم",
    },
  };

  const t = translations[locale];

  // Setup Mode Render
  if (mode === "setup") {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 p-6 flex items-center justify-between">
          <div className="text-2xl font-bold bg-gradient-to-r from-primary via-primary-light to-pink-500 bg-clip-text text-transparent">
            GulfHire AI
          </div>
          <div className="flex items-center gap-4">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-2xl"
        >
          <Card padding="xl" className="relative overflow-hidden">
            <div className="relative z-10">
              {/* Title */}
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-2">
                {t.setupTitle}
              </h2>
              <p className="text-base text-gray-600 dark:text-gray-400 text-center mb-8">
                {t.setupSubtitle}
              </p>

              {/* Resume Upload */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  {t.uploadResume}
                </label>
                <div className="relative">
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={handleFileChange}
                    className="hidden"
                    id="resume-upload"
                    disabled={isProcessing}
                  />
                  <label
                    htmlFor="resume-upload"
                    className={`flex items-center justify-center gap-3 w-full p-4 border-2 border-dashed rounded-lg cursor-pointer transition-all ${
                      resumeFile
                        ? "border-green-500 bg-green-50 dark:bg-green-900/20"
                        : "border-gray-300 dark:border-gray-700 hover:border-primary dark:hover:border-primary bg-white dark:bg-gray-800"
                    } ${isProcessing ? "opacity-50 cursor-not-allowed" : ""}`}
                  >
                    {resumeFile ? (
                      <>
                        <FiCheck className="text-2xl text-green-500" />
                        <div>
                          <p className="font-medium text-green-700 dark:text-green-400">
                            {t.resumeUploaded}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {resumeFile.name}
                          </p>
                        </div>
                      </>
                    ) : (
                      <>
                        <FiUpload className="text-2xl text-gray-500" />
                        <span className="text-gray-700 dark:text-gray-300">
                          Click to upload or drag and drop
                        </span>
                      </>
                    )}
                  </label>
                </div>
              </div>

              {/* Job Description */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  {t.jobDescLabel}
                </label>
                <textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder={t.jobDescPlaceholder}
                  rows={6}
                  disabled={isProcessing}
                  className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>

              {/* Number of Questions */}
              <div className="mb-8">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  {t.questionsLabel}
                </label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={maxQuestions}
                    onChange={(e) => setMaxQuestions(parseInt(e.target.value))}
                    disabled={isProcessing}
                    className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                  <span className="text-2xl font-bold text-primary min-w-[3rem] text-center">
                    {maxQuestions}
                  </span>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                  Recommended: 5 questions (~10-15 minutes)
                </p>
              </div>

              {/* Submit Button */}
              <Button
                size="lg"
                onClick={handleSubmit}
                disabled={!resumeFile || !jobDescription.trim() || isProcessing}
                className="w-full bg-gradient-to-r from-primary via-primary-light to-pink-500 hover:from-primary-dark hover:via-primary hover:to-pink-600 text-white border-0 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isProcessing ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <FiFileText className="mr-2" />
                    {t.continueBtn}
                  </>
                )}
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    );
  }

  // Ready Mode Render (after setup is complete)
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 p-6 flex items-center justify-between">
        <div className="text-2xl font-bold bg-gradient-to-r from-primary via-primary-light to-pink-500 bg-clip-text text-transparent">
          GulfHire AI
        </div>
        <div className="flex items-center gap-4">
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </div>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        <Card padding="xl" className="relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary/10 via-primary-light/10 to-pink-50 rounded-full -mr-32 -mt-32"></div>

          <div className="relative z-10">
            {/* Illustration */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary/20 via-primary-light/20 to-pink-50 flex items-center justify-center">
                  <FiMic className="text-6xl text-primary" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-40 h-40 rounded-full border-4 border-primary/20 animate-ping"></div>
                </div>
              </div>
            </div>

            {/* Title */}
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-2">
              {candidateName ? `Welcome, ${candidateName}!` : t.title}
            </h2>
            <p className="text-base text-gray-600 dark:text-gray-400 text-center mb-8">
              {t.subtitle}
            </p>

            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  {t.progress.replace("{count}", String(questionCount || 5))}
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400">0%</span>
              </div>
              <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary via-primary-light to-pink-500 rounded-full transition-all duration-500"
                  style={{ width: "0%" }}
                ></div>
              </div>
            </div>

            {/* Mic Test Section */}
            {showMicTest ? (
              <div className="mb-8">
                <MicTest
                  onComplete={(success) => {
                    setMicTested(success);
                    setShowMicTest(false);
                  }}
                />
              </div>
            ) : (
              <div className="mb-8">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => setShowMicTest(true)}
                  className="w-full"
                >
                  <FiMic className="mr-2" />
                  {t.testMic}
                </Button>
                {micTested && (
                  <div className="mt-4 flex items-center justify-center text-green-600 dark:text-green-400">
                    <FiCheck className="mr-2" />
                    <span className="text-sm font-medium">Microphone ready!</span>
                  </div>
                )}
              </div>
            )}

            {/* Tips */}
            <div className="mb-8 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                {t.tips}
              </h3>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  {t.tip1}
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  {t.tip2}
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  {t.tip3}
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  {t.tip4}
                </li>
              </ul>
            </div>

            {/* Start Button */}
            <Button
              size="lg"
              onClick={onStart}
              disabled={isProcessing}
              className="w-full bg-gradient-to-r from-primary via-primary-light to-pink-500 hover:from-primary-dark hover:via-primary hover:to-pink-600 text-white border-0"
            >
              {t.begin}
            </Button>
          </div>
        </Card>

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {t.needHelp}{" "}
            <a href="/support" className="text-primary hover:underline">
              {t.support}
            </a>
          </p>
        </div>
      </motion.div>
    </div>
  );
};
