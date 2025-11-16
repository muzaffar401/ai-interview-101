"use client";

import React, { useState, useEffect } from "react";
import { FiCopy, FiMaximize2, FiEye, FiLinkedin, FiCheck } from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useLocale } from "@/contexts/LocaleContext";
import toast from "react-hot-toast";

interface JobFormData {
  jobTitle: string;
  location: string;
  employmentType: string;
  salaryMin: string;
  salaryMax: string;
  applyLink: string;
  linkedInPost: boolean;
  otherPlatforms: string[];
  emailToRecruiters: boolean;
  [key: string]: any;
}

interface DistributionStepProps {
  formData: JobFormData;
  updateFormData: (updates: Partial<JobFormData>) => void;
  onNext: () => void;
  onBack: () => void;
  onPublish: () => void;
}

export const DistributionStep: React.FC<DistributionStepProps> = ({
  formData,
  updateFormData,
  onBack,
  onPublish,
}) => {
  const { t } = useLocale();
  const [applyLink, setApplyLink] = useState("");

  useEffect(() => {
    if (formData.jobTitle && formData.location) {
      const slug = formData.jobTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
      const locationSlug = formData.location.toLowerCase().replace(/\s+/g, "-");
      setApplyLink(`gulfhire.ai/apply/${slug}-${locationSlug}`);
    }
  }, [formData.jobTitle, formData.location]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`https://${applyLink}`);
    toast.success("Link copied to clipboard!");
  };

  const handleCopyQR = () => {
    // Mock QR code generation
    toast.success("QR code copied!");
  };

  const handlePreviewForm = () => {
    toast.success("Opening preview...");
  };

  const salaryRange = formData.salaryMin && formData.salaryMax
    ? `AED ${formData.salaryMin}–${formData.salaryMax}`
    : "";

  return (
    <Card padding="lg" variant="elevated">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          {t("jobs.distribution.title")}
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Share your job posting and collect applications
        </p>
      </div>

      <div className="space-y-6">
        {/* Apply Link */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {t("jobs.distribution.applyLink")}
          </label>
          <div className="flex items-center gap-2">
            <div className="flex-1 px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg font-mono text-sm text-gray-900 dark:text-white">
              {applyLink || "gulfhire.ai/apply/..."}
            </div>
            <Button
              variant="outline"
              onClick={handleCopyLink}
              className="flex-shrink-0"
            >
              <FiCopy className="mr-2" />
              {t("jobs.distribution.copyLink")}
            </Button>
            <Button
              variant="outline"
              onClick={handleCopyQR}
              className="flex-shrink-0"
            >
              <FiMaximize2 className="mr-2" />
              {t("jobs.distribution.copyQR")}
            </Button>
            <Button
              variant="outline"
              onClick={handlePreviewForm}
              className="flex-shrink-0"
            >
              <FiEye className="mr-2" />
              {t("jobs.distribution.previewForm")}
            </Button>
          </div>
        </div>

        {/* Distribution Options */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
            {t("jobs.distribution.distributionOptions")}
          </label>
          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              <input
                type="checkbox"
                checked={formData.linkedInPost}
                onChange={(e) => updateFormData({ linkedInPost: e.target.checked })}
                className="w-5 h-5 text-primary border-gray-300 rounded focus:ring-primary"
              />
              <div className="flex-1">
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {t("jobs.distribution.linkedInPost")}
                </span>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Post directly to LinkedIn as a native job listing
                </p>
              </div>
            </label>

            <label className="flex items-center gap-3 cursor-pointer p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              <input
                type="checkbox"
                checked={formData.otherPlatforms.length > 0}
                onChange={(e) =>
                  updateFormData({
                    otherPlatforms: e.target.checked ? ["Bayt.com", "GulfTalent"] : [],
                  })
                }
                className="w-5 h-5 text-primary border-gray-300 rounded focus:ring-primary"
              />
              <div className="flex-1">
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {t("jobs.distribution.otherPlatforms")}
                </span>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Post to Bayt.com and GulfTalent
                </p>
              </div>
            </label>

            <label className="flex items-center gap-3 cursor-pointer p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              <input
                type="checkbox"
                checked={formData.emailToRecruiters}
                onChange={(e) =>
                  updateFormData({ emailToRecruiters: e.target.checked })
                }
                className="w-5 h-5 text-primary border-gray-300 rounded focus:ring-primary"
              />
              <div className="flex-1">
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {t("jobs.distribution.emailRecruiters")}
                </span>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Send job details to internal recruiters via email
                </p>
              </div>
            </label>
          </div>
        </div>

        {/* LinkedIn Preview */}
        {formData.linkedInPost && (
          <div className="mt-6 animate-in slide-in-from-top-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              {t("jobs.distribution.linkedInPreview")}
            </label>
            <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 bg-white dark:bg-gray-800">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary via-primary-light to-pink-500 flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-lg">GH</span>
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-gray-900 dark:text-white mb-1">
                    GulfHire AI
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    Hiring Platform • 2h
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {formData.jobTitle || "Job Title"}
                </h3>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-2">
                  <span>{formData.location || "Location"}</span>
                  {formData.employmentType && (
                    <>
                      <span>•</span>
                      <span>{formData.employmentType}</span>
                    </>
                  )}
                  {salaryRange && (
                    <>
                      <span>•</span>
                      <span>{salaryRange}</span>
                    </>
                  )}
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-3">
                  {formData.jobDescription?.substring(0, 200) ||
                    "We're hiring an experienced professional to join our team..."}
                </p>
              </div>

              <Button className="bg-primary hover:bg-primary-dark text-white w-full">
                Apply via AI Screening →
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Footer Buttons */}
      <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
        <Button variant="ghost" onClick={onBack}>
          {t("common.back")}
        </Button>
        <div className="flex gap-3">
          <Button variant="outline">{t("common.save")} Draft</Button>
          <Button
            onClick={onPublish}
            className="bg-gradient-to-r from-primary via-primary-light to-pink-500 hover:from-primary-dark hover:via-primary hover:to-pink-600 text-white border-0"
          >
            {t("jobs.steps.publish")} Job →
          </Button>
        </div>
      </div>
    </Card>
  );
};

