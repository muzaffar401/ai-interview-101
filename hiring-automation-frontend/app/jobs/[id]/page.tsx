"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  FiArrowLeft,
  FiEdit,
  FiPause,
  FiTrash2,
  FiDownload,
  FiStar,
  FiCalendar,
  FiX,
  FiCheck,
  FiFileText,
} from "react-icons/fi";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { RadialGauge } from "@/components/ui/RadialGauge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { useLocale } from "@/contexts/LocaleContext";
import { cn } from "@/lib/utils";
import Link from "next/link";

// Mock data
const mockJob = {
  id: "captain-uae-001",
  title: "Senior Maritime Captain",
  location: "Dubai, UAE",
  department: "Operations",
  employmentType: "Full-time",
  salaryRange: "AED 25,000 - 35,000",
  status: "active",
  applications: 45,
  funnel: {
    resume: 32,
    voice: 12,
    video: 8,
    qualified: 8,
  },
  description:
    "We are seeking an experienced Senior Maritime Captain to lead our operations team. The ideal candidate will have strong leadership skills and a proven track record in the maritime industry.",
};

const mockCandidates = [
  {
    id: "cand-001",
    name: "Bayu Aji Sadewa",
    title: "Maritime Academy Graduate",
    location: "Jakarta, Indonesia",
    aiScore: 92,
    resumeScore: 95,
    voiceScore: 88,
    videoScore: 92,
    stage: "video_passed",
    highlights: ["Strong leadership in crisis", "10+ years experience", "STCW certified"],
    status: "pending",
  },
  {
    id: "cand-002",
    name: "Mohammed Hassan",
    title: "Senior Captain",
    location: "Dubai, UAE",
    aiScore: 87,
    resumeScore: 90,
    voiceScore: 85,
    videoScore: 86,
    stage: "voice_passed",
    highlights: ["Excellent communication", "Team management"],
    status: "pending",
  },
  {
    id: "cand-003",
    name: "Fatima Al-Zahra",
    title: "Maritime Operations Lead",
    location: "Abu Dhabi, UAE",
    aiScore: 85,
    resumeScore: 88,
    voiceScore: 82,
    videoScore: 85,
    stage: "resume_passed",
    highlights: ["Safety certified", "Bilingual"],
    status: "pending",
  },
];

type TabType = "overview" | "candidates" | "analytics" | "settings";

export default function JobDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { t } = useLocale();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>("overview");
  const [selectedCandidates, setSelectedCandidates] = useState<string[]>([]);

  const tabs: { id: TabType; label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "candidates", label: "Candidates" },
    { id: "analytics", label: "Analytics" },
    { id: "settings", label: "Settings" },
  ];

  const getColorForScore = (score: number) => {
    if (score >= 90) return "#0066CC"; // primary
    if (score >= 80) return "#EC4899"; // pink
    return "#F59E0B"; // orange
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900 overflow-hidden">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8 lg:py-12 space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Link href="/jobs">
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
                    <FiArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  </button>
                </Link>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    {mockJob.title}
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400">
                    {mockJob.location} • {mockJob.employmentType} • {mockJob.salaryRange}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline">
                  <FiEdit className="mr-2" />
                  Edit Job
                </Button>
                <Button variant="outline" className="text-orange-600 hover:text-orange-700">
                  <FiPause className="mr-2" />
                  Pause
                </Button>
              </div>
            </div>

            {/* Tab Navigation */}
            <div className="border-b border-gray-200 dark:border-gray-700">
              <div className="flex gap-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "px-6 py-3 text-sm font-medium transition-colors border-b-2",
                      activeTab === tab.id
                        ? "border-primary text-primary"
                        : "border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300"
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                {/* Job Card */}
                <Card padding="lg" variant="elevated">
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary via-primary-light to-pink-500 flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-xl">GH</span>
                    </div>
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                        {mockJob.title}
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        {mockJob.description}
                      </p>
                      <div className="flex items-center gap-4 flex-wrap">
                        <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold">
                          AI Screening Active
                        </span>
                        <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-sm">
                          {mockJob.applications} Applications
                        </span>
                        <span className="px-3 py-1 bg-pink-50 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 rounded-full text-sm font-semibold">
                          {mockJob.funnel.qualified} Qualified
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Funnel Breakdown */}
                <Card padding="lg" variant="elevated">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Application Funnel
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {[
                      { label: "Resume", value: mockJob.funnel.resume, color: "#0066CC" },
                      { label: "Voice", value: mockJob.funnel.voice, color: "#EC4899" },
                      { label: "Video", value: mockJob.funnel.video, color: "#F59E0B" },
                      {
                        label: "Qualified",
                        value: mockJob.funnel.qualified,
                        color: "#10B981",
                      },
                    ].map((stage, index) => (
                      <div
                        key={index}
                        className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
                      >
                        <div className="text-3xl font-bold mb-2" style={{ color: stage.color }}>
                          {stage.value}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {stage.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Top Candidates Preview */}
                <Card padding="lg" variant="elevated">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      Top Candidates
                    </h3>
                    <Link href="/jobs/[id]?tab=candidates">
                      <Button variant="outline" size="sm">
                        View All
                      </Button>
                    </Link>
                  </div>
                  <div className="space-y-4">
                    {mockCandidates.slice(0, 3).map((candidate) => (
                      <div
                        key={candidate.id}
                        className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      >
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary via-primary-light to-pink-500 flex items-center justify-center flex-shrink-0">
                          <span className="text-white font-semibold">
                            {candidate.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </span>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 dark:text-white">
                            {candidate.name}
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {candidate.title} • {candidate.location}
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-center">
                            <div
                              className="text-2xl font-bold"
                              style={{ color: getColorForScore(candidate.aiScore) }}
                            >
                              {candidate.aiScore}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">AI Score</div>
                          </div>
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            )}

            {activeTab === "candidates" && (
              <div className="space-y-6">
                {/* Filters and Actions */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                    />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Select All
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <FiDownload className="mr-2" />
                      Export CSV
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      className="bg-pink-500 hover:bg-pink-600 text-white border-0"
                    >
                      <FiStar className="mr-2" />
                      Shortlist Selected
                    </Button>
                  </div>
                </div>

                {/* Candidates List */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {mockCandidates.map((candidate) => (
                    <Card key={candidate.id} padding="lg" variant="elevated">
                      <div className="flex items-start gap-4">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary via-primary-light to-pink-500 flex items-center justify-center flex-shrink-0">
                          <span className="text-white font-semibold text-lg">
                            {candidate.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h4 className="font-semibold text-gray-900 dark:text-white text-lg">
                                {candidate.name}
                              </h4>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                {candidate.title} • {candidate.location}
                              </p>
                            </div>
                            <div className="text-center">
                              <RadialGauge
                                value={candidate.aiScore}
                                maxValue={100}
                                size={80}
                                showValue={true}
                                color={getColorForScore(candidate.aiScore)}
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-3 gap-2 mb-4">
                            <div>
                              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                                Resume
                              </div>
                              <ProgressBar
                                value={candidate.resumeScore}
                                maxValue={100}
                                height="sm"
                                showValue={false}
                                showLabel={false}
                                color="#0066CC"
                              />
                              <div className="text-xs font-semibold text-primary mt-1">
                                {candidate.resumeScore}%
                              </div>
                            </div>
                            <div>
                              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                                Voice
                              </div>
                              <ProgressBar
                                value={candidate.voiceScore}
                                maxValue={100}
                                height="sm"
                                showValue={false}
                                showLabel={false}
                                color="#EC4899"
                              />
                              <div className="text-xs font-semibold text-pink-500 mt-1">
                                {candidate.voiceScore}%
                              </div>
                            </div>
                            <div>
                              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                                Video
                              </div>
                              <ProgressBar
                                value={candidate.videoScore}
                                maxValue={100}
                                height="sm"
                                showValue={false}
                                showLabel={false}
                                color="#F59E0B"
                              />
                              <div className="text-xs font-semibold text-orange-500 mt-1">
                                {candidate.videoScore}%
                              </div>
                            </div>
                          </div>

                          <div className="mb-4">
                            <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                              AI Highlights
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {candidate.highlights.map((highlight, idx) => (
                                <span
                                  key={idx}
                                  className="px-2 py-1 bg-primary/10 text-primary rounded text-xs"
                                >
                                  {highlight}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <Button
                              variant="secondary"
                              size="sm"
                              className="bg-pink-500 hover:bg-pink-600 text-white border-0 flex-1"
                            >
                              <FiStar className="mr-2" />
                              Shortlist
                            </Button>
                            <Button variant="outline" size="sm" className="flex-1">
                              <FiCalendar className="mr-2" />
                              Schedule
                            </Button>
                            <Button variant="outline" size="sm" className="text-red-600">
                              <FiX className="mr-2" />
                              Reject
                            </Button>
                            <Button variant="ghost" size="sm">
                              <FiFileText />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "analytics" && (
              <Card padding="lg" variant="elevated">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Job Analytics
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Analytics coming soon...
                </p>
              </Card>
            )}

            {activeTab === "settings" && (
              <Card padding="lg" variant="elevated">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Job Settings
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Settings coming soon...
                </p>
              </Card>
            )}
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}

