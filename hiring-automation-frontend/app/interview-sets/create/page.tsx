"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiFileText,
  FiBriefcase,
  FiCopy,
  FiArrowLeft,
  FiUpload,
  FiX,
  FiCheck,
} from "react-icons/fi";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { cn } from "@/lib/utils";
import toast from "react-hot-toast";

type CreationMethod = "job-description" | "position-name" | "duplicate" | null;

export default function CreateInterviewSetPage() {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [method, setMethod] = useState<CreationMethod>(null);
  const [step, setStep] = useState(1);
  const userName = "Ahmed Al-Mansouri";

  // Form states
  const [jobDescription, setJobDescription] = useState("");
  const [positionName, setPositionName] = useState("");
  const [selectedSet, setSelectedSet] = useState<string | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const existingSets = [
    { id: "1", name: "Demo - Marketing and Operation", duration: 20 },
    { id: "2", name: "AI Automation Engineer Interview Set", duration: 30 },
  ];

  const handleMethodSelect = (selectedMethod: CreationMethod) => {
    setMethod(selectedMethod);
    setStep(2);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      toast.success("File uploaded successfully!");
    }
  };

  const handleSubmit = () => {
    if (method === "job-description" && !jobDescription && !uploadedFile) {
      toast.error("Please upload a file or paste job description");
      return;
    }
    if (method === "position-name" && !positionName) {
      toast.error("Please enter position name");
      return;
    }
    if (method === "duplicate" && !selectedSet) {
      toast.error("Please select an interview set to duplicate");
      return;
    }

    toast.success("Interview set created successfully!");
    setTimeout(() => {
      router.push("/interview-sets");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div
        className={cn(
          "fixed left-0 top-0 h-screen z-30 transition-transform duration-300 ease-in-out",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
          "lg:translate-x-0"
        )}
      >
        <Sidebar
          userName={userName}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div
        className={cn(
          "flex-1 flex flex-col min-w-0 transition-all duration-300",
          sidebarCollapsed ? "lg:ml-20" : "lg:ml-72"
        )}
      >
        <Header
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          userName={userName}
        />

        <main className="flex-1 overflow-y-auto bg-gray-50">
          <div className="max-w-4xl mx-auto px-6 lg:px-10 py-8 lg:py-12">
            {/* Back Button */}
            <button
              onClick={() => router.back()}
              className="flex items-center gap-2 text-gray-600 hover:text-primary mb-6 transition-colors"
            >
              <FiArrowLeft />
              <span className="text-sm font-medium">
                Back to Interview Sets
              </span>
            </button>

            {/* Step 1: Method Selection */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-2">
                    Create New Interview Set
                  </h1>
                  <p className="text-gray-600">
                    Select a method to quickly generate new interview set
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Job Description Method */}
                  <motion.button
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleMethodSelect("job-description")}
                    className="p-6 bg-white rounded-xl border-2 border-gray-200 hover:border-primary transition-all text-left group"
                  >
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <FiFileText className="text-primary text-xl" />
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2">
                      Job Description
                    </h3>
                    <p className="text-sm text-gray-600">
                      Upload your JD or paste your JD to create interview set
                    </p>
                  </motion.button>

                  {/* Position Name Method */}
                  <motion.button
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleMethodSelect("position-name")}
                    className="p-6 bg-white rounded-xl border-2 border-gray-200 hover:border-primary transition-all text-left group"
                  >
                    <div className="w-12 h-12 rounded-lg bg-pink-50 flex items-center justify-center mb-4 group-hover:bg-pink-100 transition-colors">
                      <FiBriefcase className="text-pink-500 text-xl" />
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2">
                      Position Name
                    </h3>
                    <p className="text-sm text-gray-600">
                      Enter your position name you are hiring for
                    </p>
                  </motion.button>

                  {/* Duplicate Method */}
                  <motion.button
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleMethodSelect("duplicate")}
                    className="p-6 bg-white rounded-xl border-2 border-gray-200 hover:border-primary transition-all text-left group"
                  >
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <FiCopy className="text-primary text-xl" />
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2">
                      Duplicate Interview Set
                    </h3>
                    <p className="text-sm text-gray-600">
                      Duplicate from an existing interview set
                    </p>
                  </motion.button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Form Based on Method */}
            {step === 2 && method && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-2">
                      {method === "job-description" && "Job Description"}
                      {method === "position-name" && "Position Name"}
                      {method === "duplicate" && "Duplicate Interview Set"}
                    </h1>
                    <p className="text-gray-600">
                      {method === "job-description" &&
                        "Upload or paste your job description"}
                      {method === "position-name" &&
                        "Enter the position details"}
                      {method === "duplicate" &&
                        "Select an interview set to duplicate"}
                    </p>
                  </div>
                  <button
                    onClick={() => setStep(1)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600"
                  >
                    <FiX className="text-xl" />
                  </button>
                </div>

                <Card padding="lg" variant="elevated">
                  <AnimatePresence mode="wait">
                    {method === "job-description" && (
                      <motion.div
                        key="jd"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="space-y-6"
                      >
                        {/* File Upload */}
                        <div>
                          <label className="block text-sm font-semibold text-gray-900 mb-3">
                            Upload Job Description File
                          </label>
                          <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:border-primary transition-colors cursor-pointer">
                            <input
                              type="file"
                              accept=".pdf,.doc,.docx,.txt"
                              onChange={handleFileUpload}
                              className="hidden"
                              id="jd-upload"
                            />
                            <label
                              htmlFor="jd-upload"
                              className="cursor-pointer"
                            >
                              {uploadedFile ? (
                                <div className="space-y-2">
                                  <FiCheck className="text-green-500 text-3xl mx-auto" />
                                  <p className="text-sm font-medium text-gray-900">
                                    {uploadedFile.name}
                                  </p>
                                  <p className="text-xs text-gray-500">
                                    Click to change file
                                  </p>
                                </div>
                              ) : (
                                <div className="space-y-2">
                                  <FiUpload className="text-gray-400 text-3xl mx-auto" />
                                  <p className="text-sm font-medium text-gray-900">
                                    Click to upload or drag and drop
                                  </p>
                                  <p className="text-xs text-gray-500">
                                    PDF, DOC, DOCX, TXT (max 10MB)
                                  </p>
                                </div>
                              )}
                            </label>
                          </div>
                        </div>

                        <div className="relative">
                          <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-200"></div>
                          </div>
                          <div className="relative flex justify-center text-sm">
                            <span className="px-4 bg-white text-gray-500 font-medium">
                              OR
                            </span>
                          </div>
                        </div>

                        {/* Text Input */}
                        <div>
                          <label className="block text-sm font-semibold text-gray-900 mb-3">
                            Paste Job Description
                          </label>
                          <textarea
                            value={jobDescription}
                            onChange={(e) => setJobDescription(e.target.value)}
                            placeholder="Paste your job description here..."
                            rows={12}
                            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary resize-none text-sm"
                          />
                        </div>
                      </motion.div>
                    )}

                    {method === "position-name" && (
                      <motion.div
                        key="position"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="space-y-6"
                      >
                        <Input
                          label="Position Name"
                          placeholder="e.g., Senior Marine Engineer"
                          value={positionName}
                          onChange={(e) => setPositionName(e.target.value)}
                          required
                        />
                        <div>
                          <label className="block text-sm font-semibold text-gray-900 mb-3">
                            Additional Details (Optional)
                          </label>
                          <textarea
                            placeholder="Add any additional requirements or notes..."
                            rows={6}
                            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary resize-none text-sm"
                          />
                        </div>
                      </motion.div>
                    )}

                    {method === "duplicate" && (
                      <motion.div
                        key="duplicate"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="space-y-6"
                      >
                        <div>
                          <label className="block text-sm font-semibold text-gray-900 mb-3">
                            Select Interview Set to Duplicate
                          </label>
                          <div className="space-y-3">
                            {existingSets.map((set) => (
                              <button
                                key={set.id}
                                onClick={() => setSelectedSet(set.id)}
                                className={cn(
                                  "w-full p-4 rounded-lg border-2 text-left transition-all",
                                  selectedSet === set.id
                                    ? "border-primary bg-primary/5"
                                    : "border-gray-200 hover:border-gray-300"
                                )}
                              >
                                <div className="flex items-center justify-between">
                                  <div>
                                    <h4 className="font-semibold text-gray-900">
                                      {set.name}
                                    </h4>
                                    <p className="text-sm text-gray-500 mt-1">
                                      Duration: {set.duration} mins
                                    </p>
                                  </div>
                                  {selectedSet === set.id && (
                                    <FiCheck className="text-primary text-xl" />
                                  )}
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
                    <Button variant="outline" onClick={() => setStep(1)}>
                      Back
                    </Button>
                    <Button onClick={handleSubmit}>Create Interview Set</Button>
                  </div>
                </Card>
              </motion.div>
            )}
          </div>

          <Footer variant="dashboard" />
        </main>
      </div>
    </div>
  );
}
