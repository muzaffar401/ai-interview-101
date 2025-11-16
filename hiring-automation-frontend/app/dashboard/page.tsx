"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FiCalendar,
  FiMail,
  FiUser,
  FiFileText,
  FiUsers,
  FiBriefcase,
  FiChevronRight,
  FiPlus,
  FiMapPin,
} from "react-icons/fi";
import { Card } from "@/components/ui/Card";
import { StatCard3D } from "@/components/dashboard/StatCard3D";
import { VacancyChart } from "@/components/dashboard/VacancyChart";
import { WeeklyViewsChart } from "@/components/dashboard/WeeklyViewsChart";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { useLocale } from "@/contexts/LocaleContext";
import Link from "next/link";

export default function DashboardPage() {
  const { t } = useLocale();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const userName = "Ahmed Al-Mansouri";
  const userTitle = "HR Director";

  const topCandidates = [
    {
      name: "Mohammed Hassan",
      role: "Marine Engineer",
      experience: "8 years",
      match: "95%",
      status: "Shortlisted",
      location: "Dubai, UAE",
    },
    {
      name: "Fatima Al-Zahra",
      role: "Safety Officer",
      experience: "6 years",
      match: "92%",
      status: "Interview Scheduled",
      location: "Abu Dhabi, UAE",
    },
    {
      name: "Omar Abdullah",
      role: "Port Captain",
      experience: "12 years",
      match: "88%",
      status: "Under Review",
      location: "Jeddah, KSA",
    },
  ];

  const activeJobs = [
    {
      title: "Marine Engineer",
      department: "Operations",
      applicants: 45,
      interviews: 8,
      status: "Active",
      posted: "5 days ago",
    },
    {
      title: "Safety Officer",
      department: "Safety & Compliance",
      applicants: 32,
      interviews: 5,
      status: "Active",
      posted: "1 week ago",
    },
    {
      title: "Port Captain",
      department: "Maritime",
      applicants: 28,
      interviews: 6,
      status: "Active",
      posted: "3 days ago",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
      {/* Sidebar - Fixed Left */}
      <div
        className={cn(
          "fixed left-0 top-0 h-screen z-30 transition-transform duration-300 ease-in-out",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
          "lg:translate-x-0"
        )}
      >
        <Sidebar
          userName={userName}
          userTitle={userTitle}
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

      {/* Main Content Wrapper */}
      <div
        className={cn(
          "flex-1 flex flex-col min-w-0 transition-all duration-300",
          sidebarCollapsed ? "lg:ml-20" : "lg:ml-72"
        )}
      >
        {/* Header - Fixed Top */}
        <Header
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          userName={userName}
        />

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto bg-gray-50">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8 lg:py-12 space-y-8">
            {/* Page Header */}
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight mb-2">
                  {t("dashboard.title")}
                </h1>
                <p className="text-gray-600 dark:text-gray-400">{t("dashboard.subtitle")}</p>
              </div>
              <Link href="/jobs/new">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary via-primary-light to-pink-500 hover:from-primary-dark hover:via-primary hover:to-pink-600 text-white border-0 shadow-lg"
                >
                  <FiPlus className="mr-2" />
                  Create New Job Vacancy
                </Button>
              </Link>
            </div>

            {/* Stats Grid - Recruiter Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
              <StatCard3D
                title={t("dashboard.activeJobs")}
                value={24}
                icon={<FiBriefcase />}
                trend={{ value: "3 New", isPositive: true }}
                iconBg="primary"
              />
              <StatCard3D
                title={t("dashboard.totalCandidates")}
                value={156}
                icon={<FiUsers />}
                trend={{ value: "12%", isPositive: true }}
                iconBg="primary"
              />
              <StatCard3D
                title={t("dashboard.interviews")}
                value={42}
                icon={<FiCalendar />}
                trend={{ value: "8 Today", isPositive: true }}
                iconBg="secondary"
              />
              <StatCard3D
                title={t("dashboard.applications")}
                value={324}
                icon={<FiFileText />}
                trend={{ value: "18%", isPositive: true }}
                iconBg="secondary"
              />
              <StatCard3D
                title={t("dashboard.shortlisted")}
                value={28}
                icon={<FiUser />}
                trend={{ value: "5.2%", isPositive: true }}
                iconBg="primary"
              />
              <StatCard3D
                title={t("dashboard.hiredThisMonth")}
                value={12}
                icon={<FiUsers />}
                trend={{ value: "2.1%", isPositive: true }}
                iconBg="primary"
              />
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card padding="lg" variant="elevated">
                <VacancyChart />
              </Card>
              <Card padding="lg" variant="elevated">
                <WeeklyViewsChart />
              </Card>
            </div>

            {/* Top Candidates - Recruiter View */}
            <Card padding="lg" variant="elevated">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 tracking-tight mb-2">
                    {t("dashboard.topCandidates")}
                  </h2>
                  <p className="text-gray-600">
                    {t("dashboard.topCandidatesSubtitle")}
                  </p>
                </div>
                <button className="text-sm text-primary font-semibold hover:underline transition-colors">
                  {t("dashboard.viewAll")} →
                </button>
              </div>
              <div className="space-y-4">
                {topCandidates.map((candidate, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ x: 2 }}
                    className="p-5 bg-gray-50/50 rounded-xl border border-gray-100 hover:border-primary/20 hover:shadow-md transition-all cursor-pointer group"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-4 flex-1">
                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary via-primary-light to-pink-500 text-white flex items-center justify-center font-semibold text-base flex-shrink-0 shadow-sm">
                          {candidate.name.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-bold text-gray-900 text-lg group-hover:text-primary transition-colors">
                              {candidate.name}
                            </h3>
                            <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full border border-primary/20">
                              {candidate.match} Match
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600 mb-2">
                            <span className="font-medium">
                              {candidate.role}
                            </span>
                            <span className="text-gray-300">•</span>
                            <span>{candidate.experience}</span>
                            <span className="text-gray-300">•</span>
                            <span className="flex items-center gap-1">
                              <FiMapPin className="text-xs" />
                              {candidate.location}
                            </span>
                          </div>
                          <p className="text-xs text-gray-500">
                            Status:{" "}
                            <span className="font-semibold text-primary">
                              {candidate.status}
                            </span>
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 flex-shrink-0">
                        <button className="px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-dark transition-colors shadow-sm">
                          {t("common.view")} Profile
                        </button>
                        <FiChevronRight className="text-gray-400 group-hover:text-primary transition-colors" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>

            {/* Active Jobs - Recruiter View */}
            <Card padding="lg" variant="elevated">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 tracking-tight mb-2">
                    {t("dashboard.activeJobPostings")}
                  </h2>
                  <p className="text-gray-600">
                    {t("dashboard.activeJobPostingsSubtitle")}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <select className="px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary bg-white font-medium transition-all hover:border-gray-300">
                    <option>All Departments</option>
                    <option>Operations</option>
                    <option>Safety & Compliance</option>
                    <option>Maritime</option>
                  </select>
                  <button className="px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-dark transition-colors shadow-sm flex items-center gap-2">
                    <FiPlus className="text-base" />
                    {t("common.create")} Job
                  </button>
                </div>
              </div>
              <div className="space-y-4">
                {activeJobs.map((job, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ x: 2 }}
                    className="p-6 bg-gray-50/50 rounded-xl border border-gray-100 hover:border-primary/20 hover:shadow-md transition-all cursor-pointer group"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-3">
                          <h3 className="font-bold text-gray-900 text-xl group-hover:text-primary transition-colors">
                            {job.title}
                          </h3>
                          <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full border border-primary/20 whitespace-nowrap">
                            {job.status}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-2">
                          <span className="font-medium">{job.department}</span>
                          <span className="text-gray-300">•</span>
                          <span className="flex items-center gap-1.5">
                            <FiUsers className="text-xs" />
                            {job.applicants} Applicants
                          </span>
                          <span className="text-gray-300">•</span>
                          <span className="flex items-center gap-1.5">
                            <FiCalendar className="text-xs" />
                            {job.interviews} Interviews
                          </span>
                        </div>
                        <p className="text-xs text-gray-500">
                          Posted {job.posted}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 flex-shrink-0">
                        <button className="px-5 py-2.5 bg-white border border-gray-200 text-gray-700 text-sm font-semibold rounded-lg hover:bg-gray-50 transition-colors">
                          Manage
                        </button>
                        <FiChevronRight className="text-gray-400 group-hover:text-primary transition-colors" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </div>

          {/* Footer */}
          <Footer variant="dashboard" />
        </main>
      </div>

      {/* FAB for Post Job */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="fixed bottom-8 right-8 z-40"
      >
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-16 h-16 bg-gradient-to-r from-primary via-primary-light to-pink-500 text-white rounded-full shadow-xl hover:shadow-2xl flex items-center justify-center transition-all hover:from-primary-dark hover:via-primary hover:to-pink-600"
          aria-label="Post new job"
        >
          <FiPlus className="text-2xl" />
        </motion.button>
      </motion.div>
    </div>
  );
}
