"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiHome,
  FiPhone,
  FiMapPin,
  FiMail,
  FiUpload,
  FiPlus,
  FiX,
  FiCheck,
  FiArrowRight,
  FiUsers,
  FiBriefcase,
  FiGlobe,
} from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/onboarding/ProgressBar";
import toast from "react-hot-toast";
import { useLocale } from "@/contexts/LocaleContext";

type Step = 1 | 2 | 3 | 4;

interface CompanyInfo {
  companyName: string;
  industry: string;
  companySize: string;
  website: string;
  location: string;
  phone: string;
  email: string;
  logo: File | null;
}

interface AdminInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
}

interface HiringNeeds {
  positions: string[];
  volume: string;
  urgency: string;
}

export default function OnboardingPage() {
  const router = useRouter();
  const { t } = useLocale();
  const [step, setStep] = useState<Step>(1);

  // Company Information
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo>({
    companyName: "",
    industry: "",
    companySize: "",
    website: "",
    location: "",
    phone: "+971",
    email: "",
    logo: null,
  });

  // Admin Information
  const [adminInfo, setAdminInfo] = useState<AdminInfo>({
    fullName: "",
    jobTitle: "",
    email: "",
    phone: "+971",
  });

  // Hiring Needs
  const [hiringNeeds, setHiringNeeds] = useState<HiringNeeds>({
    positions: [],
    volume: "",
    urgency: "",
  });

  const industries = [
    "Maritime & Shipping",
    "Oil & Gas",
    "Construction",
    "Aviation",
    "Healthcare",
    "Technology",
    "Finance",
    "Retail",
    "Hospitality",
    "Manufacturing",
    "Other",
  ];

  const companySizes = [
    "1-10 employees",
    "11-50 employees",
    "51-200 employees",
    "201-500 employees",
    "501-1000 employees",
    "1000+ employees",
  ];

  const positions = [
    "Marine Engineer",
    "Safety Officer",
    "Port Captain",
    "Operations Manager",
    "Project Manager",
    "Software Engineer",
    "Data Analyst",
    "HR Manager",
    "Other",
  ];

  const progressLabels = ["Company Info", "Admin Details", "Hiring Needs", "Complete"];

  const handleNext = async () => {
    // Validation
    if (step === 1) {
      if (!companyInfo.companyName || !companyInfo.industry || !companyInfo.companySize) {
        toast.error("Please fill all required company information");
        return;
      }
    } else if (step === 2) {
      if (!adminInfo.fullName || !adminInfo.jobTitle || !adminInfo.email) {
        toast.error("Please fill all required admin information");
        return;
      }
    } else if (step === 3) {
      if (hiringNeeds.positions.length === 0 || !hiringNeeds.volume) {
        toast.error("Please specify your hiring needs");
        return;
      }
    }

    if (step < 4) {
      setStep((step + 1) as Step);
    } else {
      // Completion
      const confetti = (await import("canvas-confetti")).default;
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#0066CC", "#EC4899"],
      });
      toast.success("Welcome to GulfHire AI! 🎉");
      setTimeout(() => {
        router.push("/dashboard");
      }, 2000);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep((step - 1) as Step);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCompanyInfo({ ...companyInfo, logo: file });
      toast.success("Logo uploaded successfully!");
    }
  };

  const togglePosition = (position: string) => {
    setHiringNeeds((prev) => ({
      ...prev,
      positions: prev.positions.includes(position)
        ? prev.positions.filter((p) => p !== position)
        : [...prev.positions, position],
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-primary/5 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Progress Bar */}
        {step < 4 && (
          <ProgressBar
            currentStep={step}
            totalSteps={3}
            labels={progressLabels}
          />
        )}

        <AnimatePresence mode="wait">
          {/* Step 1: Company Information */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="p-8 lg:p-12">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary via-primary-light to-pink-500 flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <FiHome className="text-4xl text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    Company Information
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    Tell us about your company to get started
                  </p>
                </div>

                <div className="space-y-6">
                  {/* Logo Upload */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-3">
                      Company Logo
                    </label>
                    <div className="flex items-center gap-6">
                      <div className="w-24 h-24 rounded-xl bg-gray-100 dark:bg-gray-800 border-2 border-dashed border-gray-300 dark:border-gray-700 flex items-center justify-center overflow-hidden">
                        {companyInfo.logo ? (
                          <img
                            src={URL.createObjectURL(companyInfo.logo)}
                            alt="Company Logo"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <FiHome className="text-3xl text-gray-400" />
                        )}
                      </div>
                      <label className="cursor-pointer">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileUpload}
                          className="hidden"
                        />
                        <Button variant="outline" size="sm" type="button">
                          <FiUpload className="mr-2" />
                          Upload Logo
                        </Button>
                      </label>
                    </div>
                  </div>

                  <Input
                    label="Company Name *"
                    placeholder="Enter your company name"
                    value={companyInfo.companyName}
                    onChange={(e) =>
                      setCompanyInfo({ ...companyInfo, companyName: e.target.value })
                    }
                    icon={<FiHome />}
                    required
                  />

                  <div>
                    <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-3">
                      Industry *
                    </label>
                    <select
                      value={companyInfo.industry}
                      onChange={(e) =>
                        setCompanyInfo({ ...companyInfo, industry: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                      required
                    >
                      <option value="">Select industry</option>
                      {industries.map((industry) => (
                        <option key={industry} value={industry}>
                          {industry}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-3">
                      Company Size *
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {companySizes.map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() =>
                            setCompanyInfo({ ...companyInfo, companySize: size })
                          }
                          className={`p-4 rounded-lg border-2 transition-all text-left ${
                            companyInfo.companySize === size
                              ? "border-primary bg-primary/10 dark:bg-primary/20"
                              : "border-gray-200 dark:border-gray-700 hover:border-primary/50 bg-white dark:bg-gray-800"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <div
                              className={`w-4 h-4 rounded border-2 flex items-center justify-center ${
                                companyInfo.companySize === size
                                  ? "border-primary bg-primary"
                                  : "border-gray-300 dark:border-gray-600"
                              }`}
                            >
                              {companyInfo.companySize === size && (
                                <FiCheck className="text-white text-xs" />
                              )}
                            </div>
                            <span
                              className={`text-sm font-medium ${
                                companyInfo.companySize === size
                                  ? "text-primary"
                                  : "text-gray-700 dark:text-gray-300"
                              }`}
                            >
                              {size}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                      label="Website"
                      placeholder="https://company.com"
                      value={companyInfo.website}
                      onChange={(e) =>
                        setCompanyInfo({ ...companyInfo, website: e.target.value })
                      }
                      icon={<FiGlobe />}
                    />
                    <Input
                      label="Location"
                      placeholder="Dubai, UAE"
                      value={companyInfo.location}
                      onChange={(e) =>
                        setCompanyInfo({ ...companyInfo, location: e.target.value })
                      }
                      icon={<FiMapPin />}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                      label="Phone Number"
                      placeholder="+971 50 123 4567"
                      value={companyInfo.phone}
                      onChange={(e) =>
                        setCompanyInfo({ ...companyInfo, phone: e.target.value })
                      }
                      icon={<FiPhone />}
                    />
                    <Input
                      label="Company Email"
                      placeholder="info@company.com"
                      type="email"
                      value={companyInfo.email}
                      onChange={(e) =>
                        setCompanyInfo({ ...companyInfo, email: e.target.value })
                      }
                      icon={<FiMail />}
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-4 mt-8">
                  <Button onClick={handleNext} size="lg" className="min-w-[120px]">
                    Continue
                    <FiArrowRight className="ml-2" />
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}

          {/* Step 2: Admin Information */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="p-8 lg:p-12">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary via-primary-light to-pink-500 flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <FiUsers className="text-4xl text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    Administrator Details
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    Set up your admin account
                  </p>
                </div>

                <div className="space-y-6">
                  <Input
                    label="Full Name *"
                    placeholder="Enter your full name"
                    value={adminInfo.fullName}
                    onChange={(e) =>
                      setAdminInfo({ ...adminInfo, fullName: e.target.value })
                    }
                    icon={<FiUsers />}
                    required
                  />

                  <Input
                    label="Job Title *"
                    placeholder="e.g., HR Director, Talent Acquisition Manager"
                    value={adminInfo.jobTitle}
                    onChange={(e) =>
                      setAdminInfo({ ...adminInfo, jobTitle: e.target.value })
                    }
                    icon={<FiBriefcase />}
                    required
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                      label="Email Address *"
                      placeholder="admin@company.com"
                      type="email"
                      value={adminInfo.email}
                      onChange={(e) =>
                        setAdminInfo({ ...adminInfo, email: e.target.value })
                      }
                      icon={<FiMail />}
                      required
                    />
                    <Input
                      label="Phone Number"
                      placeholder="+971 50 123 4567"
                      value={adminInfo.phone}
                      onChange={(e) =>
                        setAdminInfo({ ...adminInfo, phone: e.target.value })
                      }
                      icon={<FiPhone />}
                    />
                  </div>
                </div>

                <div className="flex justify-between gap-4 mt-8">
                  <Button variant="outline" onClick={handleBack} size="lg">
                    Back
                  </Button>
                  <Button onClick={handleNext} size="lg" className="min-w-[120px]">
                    Continue
                    <FiArrowRight className="ml-2" />
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}

          {/* Step 3: Hiring Needs */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="p-8 lg:p-12">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary via-primary-light to-pink-500 flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <FiBriefcase className="text-4xl text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    Hiring Needs
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    Help us understand your hiring requirements
                  </p>
                </div>

                <div className="space-y-8">
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-4">
                      Positions You're Hiring For *
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {positions.map((position) => (
                        <button
                          key={position}
                          type="button"
                          onClick={() => togglePosition(position)}
                          className={`p-4 rounded-lg border-2 transition-all text-left ${
                            hiringNeeds.positions.includes(position)
                              ? "border-primary bg-primary/10 dark:bg-primary/20"
                              : "border-gray-200 dark:border-gray-700 hover:border-primary/50 bg-white dark:bg-gray-800"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <div
                              className={`w-4 h-4 rounded border-2 flex items-center justify-center ${
                                hiringNeeds.positions.includes(position)
                                  ? "border-primary bg-primary"
                                  : "border-gray-300 dark:border-gray-600"
                              }`}
                            >
                              {hiringNeeds.positions.includes(position) && (
                                <FiCheck className="text-white text-xs" />
                              )}
                            </div>
                            <span
                              className={`text-sm font-medium ${
                                hiringNeeds.positions.includes(position)
                                  ? "text-primary"
                                  : "text-gray-700 dark:text-gray-300"
                              }`}
                            >
                              {position}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-3">
                      Hiring Volume *
                    </label>
                    <select
                      value={hiringNeeds.volume}
                      onChange={(e) =>
                        setHiringNeeds({ ...hiringNeeds, volume: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                      required
                    >
                      <option value="">Select hiring volume</option>
                      <option value="1-5">1-5 positions per month</option>
                      <option value="6-20">6-20 positions per month</option>
                      <option value="21-50">21-50 positions per month</option>
                      <option value="50+">50+ positions per month</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-3">
                      Hiring Urgency
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {["Low", "Medium", "High"].map((urgency) => (
                        <button
                          key={urgency}
                          type="button"
                          onClick={() =>
                            setHiringNeeds({ ...hiringNeeds, urgency })
                          }
                          className={`p-4 rounded-lg border-2 transition-all ${
                            hiringNeeds.urgency === urgency
                              ? "border-primary bg-primary/10 dark:bg-primary/20"
                              : "border-gray-200 dark:border-gray-700 hover:border-primary/50 bg-white dark:bg-gray-800"
                          }`}
                        >
                          <div className="flex items-center gap-2 justify-center">
                            <div
                              className={`w-4 h-4 rounded border-2 flex items-center justify-center ${
                                hiringNeeds.urgency === urgency
                                  ? "border-primary bg-primary"
                                  : "border-gray-300 dark:border-gray-600"
                              }`}
                            >
                              {hiringNeeds.urgency === urgency && (
                                <FiCheck className="text-white text-xs" />
                              )}
                            </div>
                            <span
                              className={`text-sm font-medium ${
                                hiringNeeds.urgency === urgency
                                  ? "text-primary"
                                  : "text-gray-700 dark:text-gray-300"
                              }`}
                            >
                              {urgency}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex justify-between gap-4 mt-8">
                  <Button variant="outline" onClick={handleBack} size="lg">
                    Back
                  </Button>
                  <Button onClick={handleNext} size="lg" className="min-w-[120px]">
                    Complete Setup
                    <FiArrowRight className="ml-2" />
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}

          {/* Step 4: Completion */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="p-12 lg:p-16 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                  className="w-24 h-24 rounded-full bg-gradient-to-br from-primary via-primary-light to-pink-500 flex items-center justify-center mx-auto mb-6 shadow-xl"
                >
                  <FiCheck className="text-5xl text-white" />
                </motion.div>

                <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                  Welcome to GulfHire AI! 🎉
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
                  Your company profile has been set up successfully. You're now ready to
                  start automating your hiring process with AI-powered interviews.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button onClick={() => router.push("/dashboard")} size="lg">
                    Go to Dashboard
                    <FiArrowRight className="ml-2" />
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => router.push("/interview-sets/create")}
                    size="lg"
                  >
                    Create First Interview Set
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
