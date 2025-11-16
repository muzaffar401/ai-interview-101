"use client";

import React, { useState } from "react";
import { FiToggleLeft, FiToggleRight, FiPlus, FiX, FiZap } from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { useLocale } from "@/contexts/LocaleContext";
import toast from "react-hot-toast";

interface JobFormData {
  resumeAnalysis: boolean;
  resumeThreshold: number;
  mustHaveSkills: string[];
  voiceInterview: boolean;
  voiceQuestions: string[];
  videoInterview: boolean;
  videoPrompt: string;
  autoAdvanceResumeToVoice: boolean;
  autoAdvanceVoiceToVideo: boolean;
  [key: string]: any;
}

interface ScreeningPipelineStepProps {
  formData: JobFormData;
  updateFormData: (updates: Partial<JobFormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export const ScreeningPipelineStep: React.FC<ScreeningPipelineStepProps> = ({
  formData,
  updateFormData,
  onBack,
  onNext,
}) => {
  const { t } = useLocale();
  const [newSkill, setNewSkill] = useState("");
  const [newQuestion, setNewQuestion] = useState("");

  const toggleResumeAnalysis = () => {
    updateFormData({ resumeAnalysis: !formData.resumeAnalysis });
  };

  const toggleVoiceInterview = () => {
    updateFormData({ voiceInterview: !formData.voiceInterview });
  };

  const toggleVideoInterview = () => {
    updateFormData({ videoInterview: !formData.videoInterview });
  };

  const handleAddSkill = () => {
    if (newSkill.trim() && !formData.mustHaveSkills.includes(newSkill.trim())) {
      updateFormData({
        mustHaveSkills: [...formData.mustHaveSkills, newSkill.trim()],
      });
      setNewSkill("");
    }
  };

  const handleRemoveSkill = (skill: string) => {
    updateFormData({
      mustHaveSkills: formData.mustHaveSkills.filter((s) => s !== skill),
    });
  };

  const handleAddQuestion = () => {
    if (newQuestion.trim() && !formData.voiceQuestions.includes(newQuestion.trim())) {
      updateFormData({
        voiceQuestions: [...formData.voiceQuestions, newQuestion.trim()],
      });
      setNewQuestion("");
    }
  };

  const handleRemoveQuestion = (question: string) => {
    updateFormData({
      voiceQuestions: formData.voiceQuestions.filter((q) => q !== question),
    });
  };

  const handleSuggestSkills = () => {
    toast.loading("Generating skills...", { id: "suggest-skills" });
    setTimeout(() => {
      const suggestedSkills = [
        "Maritime Certification",
        "STCW",
        "Leadership",
        "Navigation Systems",
        "Safety Management",
      ];
      updateFormData({
        mustHaveSkills: [...formData.mustHaveSkills, ...suggestedSkills].filter(
          (v, i, a) => a.indexOf(v) === i
        ),
      });
      toast.success("Skills suggested!", { id: "suggest-skills" });
    }, 1500);
  };

  const handleGenerateQuestions = () => {
    toast.loading("Generating questions...", { id: "generate-questions" });
    setTimeout(() => {
      const suggestedQuestions = [
        "Tell me about a time you led a team under pressure.",
        "How do you ensure team safety in rough seas?",
        "Describe your experience with navigation systems.",
      ];
      updateFormData({
        voiceQuestions: [...formData.voiceQuestions, ...suggestedQuestions].filter(
          (v, i, a) => a.indexOf(v) === i
        ),
      });
      toast.success("Questions generated!", { id: "generate-questions" });
    }, 1500);
  };

  const handleGeneratePrompt = () => {
    toast.loading("Generating prompt...", { id: "generate-prompt" });
    setTimeout(() => {
      updateFormData({
        videoPrompt:
          "Record a 2-minute introduction video and demonstrate your navigation skills. Show us how you would handle a challenging maritime scenario.",
      });
      toast.success("Prompt generated!", { id: "generate-prompt" });
    }, 1500);
  };

  return (
    <Card padding="lg" variant="elevated">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          {t("jobs.screening.title")}
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Configure your AI-powered screening pipeline
        </p>
      </div>

      <div className="space-y-6">
        {/* Resume Analysis Toggle */}
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {t("jobs.screening.resumeAnalysis")}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Automatically analyze resumes and match candidates
              </p>
            </div>
            <button
              onClick={toggleResumeAnalysis}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                formData.resumeAnalysis ? "bg-primary" : "bg-gray-300 dark:bg-gray-600"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  formData.resumeAnalysis ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>

          {formData.resumeAnalysis && (
            <div className="mt-4 space-y-4 animate-in slide-in-from-top-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t("jobs.screening.matchThreshold")}
                </label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="50"
                    max="100"
                    value={formData.resumeThreshold}
                    onChange={(e) =>
                      updateFormData({ resumeThreshold: parseInt(e.target.value) })
                    }
                    className="flex-1"
                  />
                  <span className="text-sm font-medium text-primary w-12 text-center">
                    {formData.resumeThreshold}%
                  </span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t("jobs.screening.mustHaveSkills")}
                  </label>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={handleSuggestSkills}
                    className="bg-pink-500 hover:bg-pink-600 text-white border-0"
                  >
                    <FiZap className="mr-2" />
                    {t("jobs.screening.suggestSkills")}
                  </Button>
                </div>
                <div className="flex gap-2 mb-2">
                  <Input
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleAddSkill()}
                    placeholder="Add a skill..."
                    className="flex-1"
                  />
                  <Button onClick={handleAddSkill}>
                    <FiPlus />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.mustHaveSkills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                    >
                      {skill}
                      <button
                        onClick={() => handleRemoveSkill(skill)}
                        className="hover:text-primary-dark"
                      >
                        <FiX className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Voice Interview Toggle */}
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {t("jobs.screening.voiceInterview")}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Conduct async voice interviews with AI
              </p>
            </div>
            <button
              onClick={toggleVoiceInterview}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                formData.voiceInterview ? "bg-primary" : "bg-gray-300 dark:bg-gray-600"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  formData.voiceInterview ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>

          {formData.voiceInterview && (
            <div className="mt-4 space-y-4 animate-in slide-in-from-top-2">
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  {t("jobs.screening.voiceQuestions")}
                </label>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleGenerateQuestions}
                  className="bg-pink-500 hover:bg-pink-600 text-white border-0"
                >
                  <FiZap className="mr-2" />
                  {t("jobs.screening.generateQuestions")}
                </Button>
              </div>
              <div className="flex gap-2 mb-2">
                <Input
                  value={newQuestion}
                  onChange={(e) => setNewQuestion(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleAddQuestion()}
                  placeholder="Add a question..."
                  className="flex-1"
                />
                <Button onClick={handleAddQuestion}>
                  <FiPlus />
                </Button>
              </div>
              <div className="space-y-2">
                {formData.voiceQuestions.map((question, index) => (
                  <div
                    key={index}
                    className="flex items-start justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
                  >
                    <span className="text-sm text-gray-700 dark:text-gray-300 flex-1">
                      {index + 1}. {question}
                    </span>
                    <button
                      onClick={() => handleRemoveQuestion(question)}
                      className="ml-2 text-gray-400 hover:text-red-500"
                    >
                      <FiX className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Video Interview Toggle */}
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {t("jobs.screening.videoInterview")}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Request video responses from candidates
              </p>
            </div>
            <button
              onClick={toggleVideoInterview}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                formData.videoInterview ? "bg-primary" : "bg-gray-300 dark:bg-gray-600"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  formData.videoInterview ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>

          {formData.videoInterview && (
            <div className="mt-4 space-y-4 animate-in slide-in-from-top-2">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t("jobs.screening.videoPrompt")}
                  </label>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={handleGeneratePrompt}
                    className="bg-pink-500 hover:bg-pink-600 text-white border-0"
                  >
                    <FiZap className="mr-2" />
                    {t("jobs.screening.generatePrompt")}
                  </Button>
                </div>
                <textarea
                  value={formData.videoPrompt}
                  onChange={(e) => updateFormData({ videoPrompt: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                  placeholder="Enter video prompt..."
                />
              </div>
            </div>
          )}
        </div>

        {/* Auto-Advance Logic */}
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 bg-gray-50 dark:bg-gray-800/50">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            {t("jobs.screening.autoAdvance")}
          </h3>
          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.autoAdvanceResumeToVoice}
                onChange={(e) =>
                  updateFormData({ autoAdvanceResumeToVoice: e.target.checked })
                }
                className="w-5 h-5 text-primary border-gray-300 rounded focus:ring-primary"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                {t("jobs.screening.resumeToVoice")}
              </span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.autoAdvanceVoiceToVideo}
                onChange={(e) =>
                  updateFormData({ autoAdvanceVoiceToVideo: e.target.checked })
                }
                className="w-5 h-5 text-primary border-gray-300 rounded focus:ring-primary"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                {t("jobs.screening.voiceToVideo")}
              </span>
            </label>
          </div>
        </div>
      </div>

      {/* Footer Buttons */}
      <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
        <Button variant="ghost" onClick={onBack}>
          {t("common.back")}
        </Button>
        <div className="flex gap-3">
          <Button variant="outline">{t("common.save")} Draft</Button>
          <Button onClick={onNext} className="bg-primary hover:bg-primary-dark text-white">
            {t("common.next")}: {t("jobs.steps.distribution")} →
          </Button>
        </div>
      </div>
    </Card>
  );
};

