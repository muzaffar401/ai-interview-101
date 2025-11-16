"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FiSearch,
  FiChevronDown,
  FiMoreVertical,
  FiDownload,
  FiFilter,
  FiUser,
} from "react-icons/fi";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { cn } from "@/lib/utils";

interface CandidateSubmission {
  id: string;
  createdDate: string;
  name: string;
  email: string;
  interviewSet: string;
  cvScore: number | null;
  aiInterviewScore: number | null;
  combinedScore: number | null;
  stage: string;
  avatar?: string;
}

export default function SubmissionsPage() {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCandidates, setSelectedCandidates] = useState<string[]>([]);
  const userName = "Ahmed Al-Mansouri";

  const submissions: CandidateSubmission[] = [
    {
      id: "1",
      createdDate: "27 May 2025, 22:19",
      name: "Demo - Park Ji-Hye",
      email: "contact@flowmingo.ai",
      interviewSet: "Demo - Marketing and Operation",
      cvScore: null,
      aiInterviewScore: null,
      combinedScore: null,
      stage: "Unassigned",
    },
    {
      id: "2",
      createdDate: "15 Nov 2025, 14:30",
      name: "Mohammed Hassan",
      email: "m.hassan@email.com",
      interviewSet: "AI Automation Engineer Interview Set",
      cvScore: 85,
      aiInterviewScore: 92,
      combinedScore: 88,
      stage: "Shortlisted",
    },
    {
      id: "3",
      createdDate: "14 Nov 2025, 10:15",
      name: "Fatima Al-Zahra",
      email: "f.alzahra@email.com",
      interviewSet: "AI Automation Engineer Interview Set",
      cvScore: 78,
      aiInterviewScore: 85,
      combinedScore: 81,
      stage: "Under Review",
    },
    {
      id: "4",
      createdDate: "13 Nov 2025, 16:45",
      name: "Omar Abdullah",
      email: "o.abdullah@email.com",
      interviewSet: "Marine Engineer Assessment",
      cvScore: 90,
      aiInterviewScore: 88,
      combinedScore: 89,
      stage: "Interview Scheduled",
    },
  ];

  const filteredSubmissions = submissions.filter((submission) =>
    submission.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    submission.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleSelectCandidate = (id: string) => {
    setSelectedCandidates((prev) =>
      prev.includes(id)
        ? prev.filter((c) => c !== id)
        : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedCandidates.length === filteredSubmissions.length) {
      setSelectedCandidates([]);
    } else {
      setSelectedCandidates(filteredSubmissions.map((s) => s.id));
    }
  };

  const formatScore = (score: number | null) => {
    if (score === null) return "Cannot evaluate";
    return score.toString();
  };

  const getScoreColor = (score: number | null) => {
    if (score === null) return "text-gray-400";
    if (score >= 85) return "text-primary"; // Blue for high scores
    if (score >= 70) return "text-pink-500"; // Pink for medium scores
    return "text-orange-600";
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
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

        <main className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8 lg:py-12">
            {/* Page Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight mb-2">
                  All Submissions ({filteredSubmissions.length} applicant{filteredSubmissions.length !== 1 ? 's' : ''})
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  Review and manage all candidate submissions
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                  <FiFilter className="text-gray-600 dark:text-gray-400" />
                  Filter
                </button>
                <button className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                  <FiDownload className="text-gray-600 dark:text-gray-400" />
                  Export
                </button>
              </div>
            </div>

            {/* Search */}
            <div className="mb-6">
              <div className="relative max-w-md">
                <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search candidates..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-sm"
                />
              </div>
            </div>

            {/* Table */}
            <Card padding="md" variant="elevated">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="px-4 py-3 text-left">
                        <input
                          type="checkbox"
                          checked={selectedCandidates.length === filteredSubmissions.length}
                          onChange={toggleSelectAll}
                          className="rounded border-gray-300 text-primary focus:ring-primary"
                        />
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Created Date
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Candidate Information
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Interview Set
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        <div className="flex items-center gap-2">
                          <span>Score</span>
                          <div className="flex items-center gap-1 text-[10px]">
                            <span>CV</span>
                            <span>AI Interview</span>
                            <span>Combined</span>
                          </div>
                        </div>
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Stage
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredSubmissions.map((submission) => (
                      <motion.tr
                        key={submission.id}
                        whileHover={{ backgroundColor: "#F9FAFB" }}
                        className="cursor-pointer"
                        onClick={() => router.push(`/submissions/${submission.id}`)}
                      >
                        <td className="px-4 py-4">
                          <input
                            type="checkbox"
                            checked={selectedCandidates.includes(submission.id)}
                            onChange={() => toggleSelectCandidate(submission.id)}
                            onClick={(e) => e.stopPropagation()}
                            className="rounded border-gray-300 text-primary focus:ring-primary"
                          />
                        </td>
                        <td className="px-4 py-4">
                          <p className="text-sm text-gray-900">{submission.createdDate}</p>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary via-primary-light to-pink-500 text-white flex items-center justify-center font-semibold text-sm">
                              {submission.name.charAt(0)}
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-900">
                                {submission.name}
                              </p>
                              <p className="text-xs text-gray-500">{submission.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <p className="text-sm text-gray-900">{submission.interviewSet}</p>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-4">
                            <div className="text-center">
                              <p className={cn("text-sm font-semibold", getScoreColor(submission.cvScore))}>
                                {formatScore(submission.cvScore)}
                              </p>
                            </div>
                            <div className="text-center">
                              <p className={cn("text-sm font-semibold", getScoreColor(submission.aiInterviewScore))}>
                                {formatScore(submission.aiInterviewScore)}
                              </p>
                            </div>
                            <div className="text-center">
                              <p className={cn("text-sm font-semibold", getScoreColor(submission.combinedScore))}>
                                {formatScore(submission.combinedScore)}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <select
                            value={submission.stage}
                            onChange={(e) => {}}
                            onClick={(e) => e.stopPropagation()}
                            className="px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                          >
                            <option>Unassigned</option>
                            <option>Under Review</option>
                            <option>Shortlisted</option>
                            <option>Interview Scheduled</option>
                            <option>Rejected</option>
                            <option>Hired</option>
                          </select>
                        </td>
                        <td className="px-4 py-4">
                          <button
                            onClick={(e) => e.stopPropagation()}
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-400 hover:text-gray-600"
                          >
                            <FiMoreVertical />
                          </button>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between px-4 py-4 border-t border-gray-200 mt-4">
                <p className="text-sm text-gray-600">
                  Showing {filteredSubmissions.length} of {filteredSubmissions.length} submissions
                </p>
                <div className="flex items-center gap-2">
                  <button
                    disabled
                    className="px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-gray-400 cursor-not-allowed text-sm"
                  >
                    Previous
                  </button>
                  <button className="px-3 py-1.5 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-dark transition-colors">
                    1
                  </button>
                  <button
                    disabled
                    className="px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-gray-400 cursor-not-allowed text-sm"
                  >
                    Next
                  </button>
                </div>
              </div>
            </Card>
          </div>

          <Footer variant="dashboard" />
        </main>
      </div>
    </div>
  );
}

