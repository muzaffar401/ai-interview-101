"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FiPlus,
  FiSearch,
  FiClock,
  FiUsers,
  FiMoreVertical,
  FiEdit,
  FiTrash2,
  FiEye,
  FiUserPlus,
} from "react-icons/fi";
import { Card } from "@/components/ui/Card";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

type FilterTab = "active" | "inactive" | "archived" | "draft";

interface InterviewSet {
  id: string;
  title: string;
  duration: number; // in minutes
  status: FilterTab;
  updatedDate: string;
  candidateCount: number;
}

export default function InterviewSetsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterTab>("active");
  const [searchQuery, setSearchQuery] = useState("");
  const userName = "Ahmed Al-Mansouri";

  const interviewSets: InterviewSet[] = [
    {
      id: "1",
      title: "Demo - Marketing and Operation",
      duration: 20,
      status: "active",
      updatedDate: "29 Aug",
      candidateCount: 0,
    },
    {
      id: "2",
      title: "AI Automation Engineer Interview Set",
      duration: 30,
      status: "active",
      updatedDate: "08 Nov",
      candidateCount: 0,
    },
    {
      id: "3",
      title: "Marine Engineer Assessment",
      duration: 25,
      status: "draft",
      updatedDate: "15 Nov",
      candidateCount: 0,
    },
    {
      id: "4",
      title: "Safety Officer Evaluation",
      duration: 20,
      status: "inactive",
      updatedDate: "01 Oct",
      candidateCount: 12,
    },
  ];

  const filteredSets = interviewSets.filter((set) => {
    const matchesFilter = set.status === activeFilter;
    const matchesSearch = set.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const filterCounts = {
    active: interviewSets.filter((s) => s.status === "active").length,
    inactive: interviewSets.filter((s) => s.status === "inactive").length,
    archived: interviewSets.filter((s) => s.status === "archived").length,
    draft: interviewSets.filter((s) => s.status === "draft").length,
  };

  const filterTabs: { key: FilterTab; label: string; count: number }[] = [
    { key: "active", label: "Active", count: filterCounts.active },
    { key: "inactive", label: "Inactive", count: filterCounts.inactive },
    { key: "archived", label: "Archived", count: filterCounts.archived },
    { key: "draft", label: "Draft", count: filterCounts.draft },
  ];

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
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8 lg:py-12">
            {/* Page Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-2">
                Interview Sets
              </h1>
              <p className="text-gray-600">
                Create and manage AI-powered interview assessments
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-2 mb-6 flex-wrap">
              {filterTabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveFilter(tab.key)}
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                    activeFilter === tab.key
                      ? "bg-primary text-white shadow-sm"
                      : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
                  )}
                >
                  {tab.label}
                  {tab.count > 0 && (
                    <span className="ml-2 px-2 py-0.5 rounded-full bg-white/20 text-xs">
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Search and Actions */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 relative">
                <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search interview sets..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-2.5 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-sm"
                />
              </div>
              <Link href="/interview-sets/create">
                <Button>
                  <FiPlus className="mr-2" />
                  New Interview Set
                </Button>
              </Link>
            </div>

            {/* Interview Sets Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSets.map((set) => (
                <motion.div
                  key={set.id}
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                >
                  <Card
                    padding="lg"
                    variant="minimal"
                    className="h-full flex flex-col"
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                          <FiClock className="text-primary text-lg" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-900">
                            {set.duration} mins
                          </p>
                        </div>
                      </div>
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-400 group-hover:text-gray-600">
                        <FiMoreVertical />
                      </button>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-gray-900 mb-4 group-hover:text-primary transition-colors">
                      {set.title}
                    </h3>

                    {/* Metadata */}
                    <div className="flex flex-wrap gap-4 mb-4 text-sm">
                      <div>
                        <p className="text-gray-500 mb-1">Status</p>
                        <span
                          className={cn(
                            "px-2.5 py-1 rounded-full text-xs font-semibold",
                            set.status === "active"
                              ? "bg-green-50 text-green-600"
                              : set.status === "draft"
                              ? "bg-yellow-50 text-yellow-600"
                              : "bg-gray-100 text-gray-600"
                          )}
                        >
                          {set.status.charAt(0).toUpperCase() +
                            set.status.slice(1)}
                        </span>
                      </div>
                      <div>
                        <p className="text-gray-500 mb-1">Updated</p>
                        <p className="font-medium text-gray-900">
                          {set.updatedDate}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 mb-1">Candidates</p>
                        <p className="font-medium text-gray-900">
                          {set.candidateCount}
                        </p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 mt-auto pt-4 border-t border-gray-100">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                      >
                        <FiUserPlus className="mr-2" />
                        Add / Invite
                      </Button>
                      <Button
                        variant="primary"
                        size="sm"
                        className="flex-1"
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                      >
                        <FiEye className="mr-2" />
                        View Set
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              ))}

              {/* Create New Card */}
              <Link href="/interview-sets/create">
                <motion.div
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-xl border-2 border-dashed border-gray-200 hover:border-primary hover:bg-primary/5 transition-all cursor-pointer group"
                >
                  <Card
                    padding="lg"
                    variant="minimal"
                    className="h-full flex flex-col items-center justify-center text-center"
                  >
                    <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <FiPlus className="text-primary text-2xl" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      Create New Interview Set
                    </h3>
                    <p className="text-sm text-gray-600">
                      Set up AI-powered interviews in minutes and start
                      evaluating candidates automatically.
                    </p>
                  </Card>
                </motion.div>
              </Link>
            </div>
          </div>

          <Footer variant="dashboard" />
        </main>
      </div>
    </div>
  );
}
