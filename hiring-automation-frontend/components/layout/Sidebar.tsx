"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FiHome,
  FiSearch,
  FiCalendar,
  FiSettings,
  FiLogOut,
  FiUser,
  FiChevronLeft,
  FiChevronRight,
  FiBriefcase,
  FiUsers,
  FiFileText,
  FiBarChart2,
} from "react-icons/fi";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useLocale } from "@/contexts/LocaleContext";

interface SidebarProps {
  userName?: string;
  userTitle?: string;
  userAvatar?: string;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  userName = "Ahmed Al-Mansouri",
  userTitle = "HR Director",
  userAvatar,
  collapsed = false,
  onToggleCollapse,
}) => {
  const pathname = usePathname();
  const { t } = useLocale();

  const navItems = [
    { icon: FiHome, label: t("common.dashboard"), path: "/dashboard" },
    { icon: FiUsers, label: t("common.candidates"), path: "/submissions" },
    { icon: FiFileText, label: "Interview Sets", path: "/interview-sets" },
    { icon: FiBriefcase, label: t("common.jobs"), path: "/jobs" },
    { icon: FiCalendar, label: t("common.schedule"), path: "/scheduler" },
    { icon: FiBarChart2, label: t("common.analytics"), path: "/analytics" },
  ];

  return (
    <div
      className={cn(
        "h-screen bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 flex flex-col overflow-hidden transition-all duration-300",
        collapsed ? "w-20" : "w-72"
      )}
    >
      {/* Logo/Brand */}
      <div
        className={cn(
          "border-b border-gray-100 flex-shrink-0 flex items-center",
          collapsed ? "px-3 py-5 justify-center" : "px-6 py-6 justify-between"
        )}
      >
        {!collapsed && (
          <h2 className="text-xl font-bold bg-gradient-to-r from-primary via-primary-light to-pink-500 bg-clip-text text-transparent tracking-tight">
            GulfHire AI
          </h2>
        )}
        {collapsed ? (
          <button
            onClick={onToggleCollapse}
            className="w-10 h-10 rounded-lg bg-gradient-to-r from-primary to-pink-500 flex items-center justify-center hover:from-primary-dark hover:to-pink-600 transition-all shadow-sm"
            aria-label="Expand sidebar"
          >
            <FiChevronRight className="text-white text-sm" />
          </button>
        ) : (
          <button
            onClick={onToggleCollapse}
            className="p-1.5 hover:bg-gray-50 rounded-lg transition-colors text-gray-500"
            aria-label="Collapse sidebar"
          >
            <FiChevronLeft className="text-lg" />
          </button>
        )}
      </div>

      {/* User Profile Section - Only show when not collapsed */}
      {!collapsed && (
        <div className="px-6 py-6 border-b border-gray-100 flex-shrink-0">
          <div className="flex items-center gap-3 mb-4">
            <div className="relative flex-shrink-0">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary via-primary-light to-pink-500 flex items-center justify-center overflow-hidden border-2 border-white shadow-sm ring-1 ring-gray-100">
                {userAvatar ? (
                  <img
                    src={userAvatar}
                    alt={userName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <FiUser className="text-lg text-white" />
                )}
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-gray-900 text-sm truncate leading-tight">
                {userName}
              </h3>
              <p className="text-xs text-gray-500 truncate mt-0.5">
                {userTitle}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-gray-50 rounded-lg text-center">
              <div className="font-bold text-gray-900 text-base">24</div>
              <div className="text-gray-600 text-xs mt-0.5">
                {t("common.jobs")}
              </div>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg text-center">
              <div className="font-bold text-gray-900 text-base">156</div>
              <div className="text-gray-600 text-xs mt-0.5">
                {t("common.candidates")}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <div
        className={cn(
          "flex-1 overflow-y-auto py-4",
          collapsed ? "px-2" : "px-4"
        )}
      >
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.path;
            return (
              <Link key={item.path} href={item.path}>
                <motion.div
                  whileHover={{ x: collapsed ? 0 : 2 }}
                  whileTap={{ scale: 0.98 }}
                  className={cn(
                    "flex items-center rounded-lg transition-all duration-150 text-sm font-medium",
                    isActive
                      ? "bg-primary/10 text-primary border-l-2 border-primary"
                      : "text-gray-600 hover:bg-gray-50 hover:text-primary",
                    collapsed ? "justify-center px-2 py-3" : "gap-3 px-3 py-3"
                  )}
                  title={collapsed ? item.label : undefined}
                >
                  <Icon className="text-lg flex-shrink-0" />
                  {!collapsed && <span>{item.label}</span>}
                </motion.div>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Actions - Fixed */}
      <div
        className={cn(
          "border-t border-gray-100 flex-shrink-0 bg-white space-y-1",
          collapsed ? "px-2 py-4" : "px-4 py-4"
        )}
      >
        <Link href="/settings">
          <motion.div
            whileHover={{ x: collapsed ? 0 : 2 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-primary transition-colors cursor-pointer text-sm font-medium",
              collapsed && "justify-center"
            )}
            title={collapsed ? t("common.settings") : undefined}
          >
            <FiSettings className="text-base flex-shrink-0" />
            {!collapsed && <span>{t("common.settings")}</span>}
          </motion.div>
        </Link>
        <Link href="/auth/login">
          <motion.div
            whileHover={{ x: collapsed ? 0 : 2 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-red-600 transition-colors cursor-pointer text-sm font-medium",
              collapsed && "justify-center"
            )}
            title={collapsed ? t("common.logout") : undefined}
          >
            <FiLogOut className="text-base flex-shrink-0" />
            {!collapsed && <span>{t("common.logout")}</span>}
          </motion.div>
        </Link>
      </div>
    </div>
  );
};
