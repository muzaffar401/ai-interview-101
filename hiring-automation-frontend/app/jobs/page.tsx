"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  FiPlus,
  FiSearch,
  FiEdit,
  FiPause,
  FiTrash2,
  FiEye,
  FiFilter,
  FiChevronDown,
  FiDownload,
  FiMoreVertical,
} from "react-icons/fi";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { StatCard3D } from "@/components/dashboard/StatCard3D";
import { useLocale } from "@/contexts/LocaleContext";
import { cn } from "@/lib/utils";

// Mock data
const mockJobs = [
  {
    id: "captain-uae-001",
    title: "Senior Maritime Captain",
    location: "Dubai, UAE",
    department: "Operations",
    status: "active",
    applications: 45,
    funnel: {
      resume: 32,
      voice: 12,
      video: 8,
      qualified: 8,
    },
    createdAt: "2024-01-15",
  },
  {
    id: "engineer-ksa-002",
    title: "Lead Marine Engineer",
    location: "Riyadh, KSA",
    department: "Engineering",
    status: "active",
    applications: 78,
    funnel: {
      resume: 45,
      voice: 18,
      video: 5,
      qualified: 5,
    },
    createdAt: "2024-01-20",
  },
  {
    id: "safety-uae-003",
    title: "Safety Officer",
    location: "Abu Dhabi, UAE",
    department: "Safety",
    status: "paused",
    applications: 23,
    funnel: {
      resume: 15,
      voice: 8,
      video: 3,
      qualified: 3,
    },
    createdAt: "2024-01-10",
  },
];

type FilterType = "all" | "active" | "paused" | "closed";

export default function VacanciesPage() {
  const { t } = useLocale();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<FilterType>("all");
  const [selectedJobs, setSelectedJobs] = useState<string[]>([]);

  // Calculate totals
  const totals = mockJobs.reduce(
    (acc, job) => {
      acc.total += job.applications;
      acc.resume += job.funnel.resume;
      acc.voice += job.funnel.voice;
      acc.video += job.funnel.video;
      return acc;
    },
    { total: 0, resume: 0, voice: 0, video: 0 }
  );

  const filteredJobs = mockJobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter =
      filter === "all" || job.status === filter;
    return matchesSearch && matchesFilter;
  });

  const getStatusBadge = (status: string) => {
    const styles = {
      active: "bg-primary/10 text-primary",
      paused: "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400",
      closed: "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400",
    };
    return (
      <span
        className={cn(
          "px-2 py-1 rounded-full text-xs font-semibold",
          styles[status as keyof typeof styles] || styles.active
        )}
      >
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const getProgressPercentage = (current: number, total: number) => {
    if (total === 0) return 0;
    return Math.round((current / total) * 100);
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
            {/* Page Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  Active Vacancies ({mockJobs.length})
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  Manage your job postings and review applications
                </p>
              </div>
              <Link href="/jobs/new">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary via-primary-light to-pink-500 hover:from-primary-dark hover:via-primary hover:to-pink-600 text-white border-0 shadow-lg"
                >
                  <FiPlus className="mr-2" />
                  Create New Job
                </Button>
              </Link>
            </div>

            {/* Filters and Search */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex gap-2 flex-wrap">
                {(["all", "active", "paused", "closed"] as FilterType[]).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={cn(
                      "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                      filter === f
                        ? "bg-primary text-white"
                        : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700"
                    )}
                  >
                    {f.charAt(0).toUpperCase() + f.slice(1)}
                  </button>
                ))}
              </div>
              <div className="flex-1 max-w-md">
                <div className="relative">
                  <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder={t("common.search") + "..."}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              <StatCard3D
                title="Total Applications"
                value={totals.total}
                icon={<FiPlus />}
                iconBg="primary"
              />
              <StatCard3D
                title="Resume Passed"
                value={totals.resume}
                icon={<FiPlus />}
                iconBg="primary"
              />
              <StatCard3D
                title="Voice Passed"
                value={totals.voice}
                icon={<FiPlus />}
                iconBg="secondary"
              />
              <StatCard3D
                title="Video Passed"
                value={totals.video}
                icon={<FiPlus />}
                iconBg="secondary"
              />
            </div>

            {/* Funnel Visualization */}
            <Card padding="lg" variant="elevated">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Application Funnel
              </h3>
              <div className="space-y-4">
                {[
                  { label: "Total", value: totals.total, color: "from-primary to-primary-light" },
                  {
                    label: "Resume",
                    value: totals.resume,
                    color: "from-primary via-primary-light to-pink-500",
                    percentage: getProgressPercentage(totals.resume, totals.total),
                  },
                  {
                    label: "Voice",
                    value: totals.voice,
                    color: "from-primary-light to-pink-500",
                    percentage: getProgressPercentage(totals.voice, totals.resume),
                  },
                  {
                    label: "Video",
                    value: totals.video,
                    color: "from-pink-500 to-pink-600",
                    percentage: getProgressPercentage(totals.video, totals.voice),
                  },
                ].map((stage, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {stage.label}
                      </span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {stage.value}
                        {stage.percentage !== undefined && ` (${stage.percentage}%)`}
                      </span>
                    </div>
                    <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className={cn(
                          "h-full bg-gradient-to-r rounded-full transition-all duration-1000",
                          stage.color
                        )}
                        style={{
                          width: `${
                            stage.percentage !== undefined
                              ? stage.percentage
                              : getProgressPercentage(stage.value, totals.total)
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Jobs Table */}
            <Card padding="lg" variant="elevated">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Job Title
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Applications
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Resume
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Voice
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Video
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Status
                      </th>
                      <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredJobs.map((job, index) => (
                      <motion.tr
                        key={job.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                      >
                        <td className="py-4 px-4">
                          <div>
                            <Link
                              href={`/jobs/${job.id}`}
                              className="font-semibold text-gray-900 dark:text-white hover:text-primary transition-colors"
                            >
                              {job.title}
                            </Link>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              {job.location}
                            </p>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <span className="font-semibold text-gray-900 dark:text-white">
                            {job.applications}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-primary rounded-full"
                                style={{
                                  width: `${getProgressPercentage(
                                    job.funnel.resume,
                                    job.applications
                                  )}%`,
                                }}
                              />
                            </div>
                            <span className="text-sm text-gray-600 dark:text-gray-400 w-12">
                              {job.funnel.resume}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-pink-500 rounded-full"
                                style={{
                                  width: `${getProgressPercentage(
                                    job.funnel.voice,
                                    job.funnel.resume
                                  )}%`,
                                }}
                              />
                            </div>
                            <span className="text-sm text-gray-600 dark:text-gray-400 w-12">
                              {job.funnel.voice}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-primary to-pink-500 rounded-full"
                                style={{
                                  width: `${getProgressPercentage(
                                    job.funnel.video,
                                    job.funnel.voice
                                  )}%`,
                                }}
                              />
                            </div>
                            <span className="text-sm text-gray-600 dark:text-gray-400 w-12">
                              {job.funnel.video}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-4">{getStatusBadge(job.status)}</td>
                        <td className="py-4 px-4">
                          <div className="flex items-center justify-end gap-2">
                            <Link href={`/jobs/${job.id}`}>
                              <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors text-gray-600 dark:text-gray-400 hover:text-primary">
                                <FiEye className="w-4 h-4" />
                              </button>
                            </Link>
                            <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors text-gray-600 dark:text-gray-400 hover:text-primary">
                              <FiEdit className="w-4 h-4" />
                            </button>
                            <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors text-gray-600 dark:text-gray-400 hover:text-orange-500">
                              <FiPause className="w-4 h-4" />
                            </button>
                            <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors text-gray-600 dark:text-gray-400 hover:text-red-500">
                              <FiTrash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}

