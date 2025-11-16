"use client";

import React, { useState } from "react";
import { FiUpload, FiZap, FiArrowRight, FiX } from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { useLocale } from "@/contexts/LocaleContext";
import toast from "react-hot-toast";

interface JobFormData {
  jobTitle: string;
  department: string;
  location: string;
  employmentType: string;
  salaryMin: string;
  salaryMax: string;
  companyLogo: File | null;
  jobDescription: string;
  [key: string]: any;
}

interface JobBasicsStepProps {
  formData: JobFormData;
  updateFormData: (updates: Partial<JobFormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export const JobBasicsStep: React.FC<JobBasicsStepProps> = ({
  formData,
  updateFormData,
  onNext,
  onBack,
}) => {
  const { t } = useLocale();
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const departments = [
    "Operations",
    "Engineering",
    "Safety",
    "Navigation",
    "Management",
    "Logistics",
  ];

  const locations = [
    "Dubai, UAE",
    "Abu Dhabi, UAE",
    "Riyadh, KSA",
    "Jeddah, KSA",
    "Dammam, KSA",
    "Doha, Qatar",
    "Kuwait City, Kuwait",
  ];

  const employmentTypes = [
    "Full-time",
    "Part-time",
    "Contract",
    "Temporary",
  ];

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Logo must be less than 5MB");
        return;
      }
      updateFormData({ companyLogo: file });
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerateDescription = () => {
    // Mock AI generation
    toast.loading("Generating description...", { id: "generate-desc" });
    setTimeout(() => {
      const mockDescription = `We are seeking an experienced ${formData.jobTitle || "professional"} to join our team. The ideal candidate will have strong leadership skills, excellent communication abilities, and a proven track record in the maritime industry.

Key Responsibilities:
• Lead and manage team operations
• Ensure compliance with safety regulations
• Coordinate with stakeholders
• Drive operational excellence

Requirements:
• Minimum 5 years of experience
• Relevant certifications
• Strong problem-solving skills
• Excellent communication in English and Arabic`;
      updateFormData({ jobDescription: mockDescription });
      toast.success("Description generated!", { id: "generate-desc" });
    }, 1500);
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.jobTitle.trim()) {
      newErrors.jobTitle = "Job title is required";
    }
    if (!formData.location) {
      newErrors.location = "Location is required";
    }
    if (!formData.employmentType) {
      newErrors.employmentType = "Employment type is required";
    }
    if (!formData.jobDescription.trim()) {
      newErrors.jobDescription = "Job description is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      onNext();
    } else {
      toast.error("Please fill in all required fields");
    }
  };

  return (
    <Card padding="lg" variant="elevated">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          {t("jobs.basics.title")}
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          {t("jobs.basics.title")}
        </p>
      </div>

      <div className="space-y-6">
        {/* Job Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {t("jobs.basics.jobTitle")} <span className="text-red-500">*</span>
          </label>
          <Input
            value={formData.jobTitle}
            onChange={(e) => updateFormData({ jobTitle: e.target.value })}
            placeholder={t("jobs.basics.jobTitlePlaceholder")}
            className={errors.jobTitle ? "border-red-500" : ""}
          />
          {errors.jobTitle && (
            <p className="mt-1 text-sm text-red-500">{errors.jobTitle}</p>
          )}
        </div>

        {/* Department */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {t("jobs.basics.department")}
          </label>
          <select
            value={formData.department}
            onChange={(e) => updateFormData({ department: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="">Select Department</option>
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>

        {/* Location & Employment Type */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t("jobs.basics.location")} <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.location}
              onChange={(e) => updateFormData({ location: e.target.value })}
              className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent ${
                errors.location ? "border-red-500" : "border-gray-300 dark:border-gray-700"
              }`}
            >
              <option value="">Select Location</option>
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
            {errors.location && (
              <p className="mt-1 text-sm text-red-500">{errors.location}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t("jobs.basics.employmentType")} <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.employmentType}
              onChange={(e) => updateFormData({ employmentType: e.target.value })}
              className={`w-full px-4 py-2 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent ${
                errors.employmentType ? "border-red-500" : "border-gray-300 dark:border-gray-700"
              }`}
            >
              <option value="">Select Type</option>
              {employmentTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            {errors.employmentType && (
              <p className="mt-1 text-sm text-red-500">{errors.employmentType}</p>
            )}
          </div>
        </div>

        {/* Salary Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {t("jobs.basics.salaryRange")}
          </label>
          <div className="grid grid-cols-2 gap-4">
            <Input
              type="number"
              value={formData.salaryMin}
              onChange={(e) => updateFormData({ salaryMin: e.target.value })}
              placeholder="25,000"
            />
            <Input
              type="number"
              value={formData.salaryMax}
              onChange={(e) => updateFormData({ salaryMax: e.target.value })}
              placeholder="35,000"
            />
          </div>
        </div>

        {/* Company Logo */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {t("jobs.basics.companyLogo")}
          </label>
          <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-6 text-center hover:border-primary dark:hover:border-primary transition-colors bg-gray-50 dark:bg-gray-800/50">
            {logoPreview ? (
              <div className="relative inline-block">
                <img
                  src={logoPreview}
                  alt="Logo preview"
                  className="h-24 w-24 rounded-lg object-cover mx-auto"
                />
                <button
                  onClick={() => {
                    setLogoPreview(null);
                    updateFormData({ companyLogo: null });
                  }}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                >
                  <FiX className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <label className="cursor-pointer">
                <FiUpload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {t("jobs.basics.logoUpload")}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                  PNG, JPG up to 5MB
                </p>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="hidden"
                />
              </label>
            )}
          </div>
        </div>

        {/* Job Description */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              {t("jobs.basics.jobDescription")} <span className="text-red-500">*</span>
            </label>
            <Button
              variant="secondary"
              size="sm"
              onClick={handleGenerateDescription}
              className="bg-pink-500 hover:bg-pink-600 text-white border-0"
            >
              <FiZap className="mr-2" />
              {t("jobs.basics.generateDescription")}
            </Button>
          </div>
          <textarea
            value={formData.jobDescription}
            onChange={(e) => updateFormData({ jobDescription: e.target.value })}
            rows={10}
            className={`w-full px-4 py-3 border rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent resize-none ${
              errors.jobDescription ? "border-red-500" : "border-gray-300 dark:border-gray-700"
            }`}
            placeholder="Enter job description..."
          />
          {errors.jobDescription && (
            <p className="mt-1 text-sm text-red-500">{errors.jobDescription}</p>
          )}
        </div>
      </div>

      {/* Footer Buttons */}
      <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
        <Button variant="ghost" onClick={onBack}>
          {t("common.cancel")}
        </Button>
        <div className="flex gap-3">
          <Button variant="outline">{t("common.save")} Draft</Button>
          <Button onClick={handleNext} className="bg-primary hover:bg-primary-dark text-white">
            {t("common.next")}: {t("jobs.steps.screening")} <FiArrowRight className="ml-2" />
          </Button>
        </div>
      </div>
    </Card>
  );
};

