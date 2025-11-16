"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { JobBasicsStep } from "@/components/jobs/JobBasicsStep";
import { ScreeningPipelineStep } from "@/components/jobs/ScreeningPipelineStep";
import { DistributionStep } from "@/components/jobs/DistributionStep";
import { PublishStep } from "@/components/jobs/PublishStep";
import { useLocale } from "@/contexts/LocaleContext";
import confetti from "canvas-confetti";

type JobPostingStep = 1 | 2 | 3 | 4;

interface JobFormData {
  // Step 1: Job Basics
  jobTitle: string;
  department: string;
  location: string;
  employmentType: string;
  salaryMin: string;
  salaryMax: string;
  companyLogo: File | null;
  jobDescription: string;
  
  // Step 2: Screening Pipeline
  resumeAnalysis: boolean;
  resumeThreshold: number;
  mustHaveSkills: string[];
  voiceInterview: boolean;
  voiceQuestions: string[];
  videoInterview: boolean;
  videoPrompt: string;
  autoAdvanceResumeToVoice: boolean;
  autoAdvanceVoiceToVideo: boolean;
  
  // Step 3: Distribution
  applyLink: string;
  linkedInPost: boolean;
  otherPlatforms: string[];
  emailToRecruiters: boolean;
  
  // Step 4: Published
  published: boolean;
  publishedAt: string | null;
}

export default function NewJobPage() {
  const { t, locale } = useLocale();
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<JobPostingStep>(1);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [formData, setFormData] = useState<JobFormData>({
    jobTitle: "",
    department: "",
    location: "",
    employmentType: "",
    salaryMin: "",
    salaryMax: "",
    companyLogo: null,
    jobDescription: "",
    resumeAnalysis: true,
    resumeThreshold: 70,
    mustHaveSkills: [],
    voiceInterview: false,
    voiceQuestions: [],
    videoInterview: false,
    videoPrompt: "",
    autoAdvanceResumeToVoice: true,
    autoAdvanceVoiceToVideo: true,
    applyLink: "",
    linkedInPost: false,
    otherPlatforms: [],
    emailToRecruiters: false,
    published: false,
    publishedAt: null,
  });

  const updateFormData = (updates: Partial<JobFormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep((prev) => (prev + 1) as JobPostingStep);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => (prev - 1) as JobPostingStep);
    }
  };

  const handlePublish = () => {
    // Generate apply link
    const slug = formData.jobTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    const link = `gulfhire.ai/apply/${slug}-${formData.location.toLowerCase().replace(/\s+/g, "-")}`;
    
    updateFormData({
      applyLink: link,
      published: true,
      publishedAt: new Date().toISOString(),
    });
    
    setCurrentStep(4);
    
    // Trigger confetti
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#0066CC", "#EC4899", "#3385D6"],
    });
  };

  const stepLabels = [
    t("jobs.steps.jobDetails"),
    t("jobs.steps.screening"),
    t("jobs.steps.distribution"),
    t("jobs.steps.publish"),
  ];

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900 overflow-hidden">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-5xl mx-auto px-6 py-8">
            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {t("jobs.progress.step")} {currentStep}/4 • {stepLabels[currentStep - 1]}
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {Math.round((currentStep / 4) * 100)}%
                </span>
              </div>
              <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary via-primary-light to-pink-500 transition-all duration-500 ease-out rounded-full"
                  style={{ width: `${(currentStep / 4) * 100}%` }}
                />
              </div>
            </div>

            {/* Step Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {currentStep === 1 && (
                  <JobBasicsStep
                    formData={formData}
                    updateFormData={updateFormData}
                    onNext={handleNext}
                    onBack={handleBack}
                  />
                )}
                {currentStep === 2 && (
                  <ScreeningPipelineStep
                    formData={formData}
                    updateFormData={updateFormData}
                    onNext={handleNext}
                    onBack={handleBack}
                  />
                )}
                {currentStep === 3 && (
                  <DistributionStep
                    formData={formData}
                    updateFormData={updateFormData}
                    onNext={handleNext}
                    onBack={handleBack}
                    onPublish={handlePublish}
                  />
                )}
                {currentStep === 4 && (
                  <PublishStep
                    formData={formData}
                    onBackToDashboard={() => router.push("/dashboard")}
                    onCreateAnother={() => {
                      setCurrentStep(1);
                      setFormData({
                        jobTitle: "",
                        department: "",
                        location: "",
                        employmentType: "",
                        salaryMin: "",
                        salaryMax: "",
                        companyLogo: null,
                        jobDescription: "",
                        resumeAnalysis: true,
                        resumeThreshold: 70,
                        mustHaveSkills: [],
                        voiceInterview: false,
                        voiceQuestions: [],
                        videoInterview: false,
                        videoPrompt: "",
                        autoAdvanceResumeToVoice: true,
                        autoAdvanceVoiceToVideo: true,
                        applyLink: "",
                        linkedInPost: false,
                        otherPlatforms: [],
                        emailToRecruiters: false,
                        published: false,
                        publishedAt: null,
                      });
                    }}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}

