"use client";

import React, { useEffect } from "react";
import { FiCheck, FiCopy, FiLinkedin, FiArrowRight, FiPlus } from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useLocale } from "@/contexts/LocaleContext";
import toast from "react-hot-toast";
import confetti from "canvas-confetti";

interface JobFormData {
  applyLink: string;
  jobTitle: string;
  [key: string]: any;
}

interface PublishStepProps {
  formData: JobFormData;
  onBackToDashboard: () => void;
  onCreateAnother: () => void;
}

export const PublishStep: React.FC<PublishStepProps> = ({
  formData,
  onBackToDashboard,
  onCreateAnother,
}) => {
  const { t } = useLocale();

  useEffect(() => {
    // Confetti already triggered in parent, but ensure it's visible
    confetti({
      particleCount: 50,
      spread: 50,
      origin: { y: 0.5 },
      colors: ["#0066CC", "#EC4899", "#3385D6"],
    });
  }, []);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`https://${formData.applyLink}`);
    toast.success("Link copied to clipboard!");
  };

  const handleShareLinkedIn = () => {
    toast.success("Opening LinkedIn share dialog...");
    // In production, this would open LinkedIn's native share API
  };

  return (
    <Card padding="lg" variant="elevated" className="text-center">
      {/* Success Icon */}
      <div className="mb-6">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary via-primary-light to-pink-500 flex items-center justify-center mx-auto mb-4 shadow-lg">
          <FiCheck className="text-4xl text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          {t("jobs.publish.title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Your job posting is now live and accepting applications
        </p>
      </div>

      {/* Live Link Card */}
      <div className="mb-8">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          {t("jobs.publish.liveLink")}
        </label>
        <div className="flex items-center gap-2 max-w-2xl mx-auto">
          <div className="flex-1 px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg font-mono text-sm text-gray-900 dark:text-white">
            {formData.applyLink || "gulfhire.ai/apply/..."}
          </div>
          <Button
            variant="outline"
            onClick={handleCopyLink}
            className="flex-shrink-0"
          >
            <FiCopy className="mr-2" />
            {t("jobs.publish.copyLink")}
          </Button>
          <Button
            onClick={handleShareLinkedIn}
            className="flex-shrink-0 bg-primary hover:bg-primary-dark text-white"
          >
            <FiLinkedin className="mr-2" />
            {t("jobs.publish.shareLinkedIn")}
          </Button>
        </div>
      </div>

      {/* Next Steps */}
      <div className="mb-8 text-left max-w-2xl mx-auto">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          {t("jobs.publish.nextSteps")}
        </h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <FiCheck className="text-primary text-xl flex-shrink-0 mt-0.5" />
            <span className="text-sm text-gray-700 dark:text-gray-300">
              {t("jobs.publish.autoScreen")}
            </span>
          </div>
          <div className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="w-5 h-5 rounded-full border-2 border-gray-300 dark:border-gray-600 flex-shrink-0 mt-0.5"></div>
            <span className="text-sm text-gray-700 dark:text-gray-300">
              {t("jobs.publish.voiceInterview")}
            </span>
          </div>
          <div className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="w-5 h-5 rounded-full border-2 border-gray-300 dark:border-gray-600 flex-shrink-0 mt-0.5"></div>
            <span className="text-sm text-gray-700 dark:text-gray-300">
              {t("jobs.publish.viewAnalytics")}
            </span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button
          variant="secondary"
          onClick={onCreateAnother}
          className="bg-pink-500 hover:bg-pink-600 text-white border-0"
        >
          <FiPlus className="mr-2" />
          {t("jobs.publish.createAnother")}
        </Button>
        <Button
          onClick={onBackToDashboard}
          className="bg-primary hover:bg-primary-dark text-white"
        >
          {t("jobs.publish.goToDashboard")} <FiArrowRight className="ml-2" />
        </Button>
      </div>
    </Card>
  );
};

