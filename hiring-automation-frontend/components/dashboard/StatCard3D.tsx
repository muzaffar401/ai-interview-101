"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface StatCard3DProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  iconBg?: "primary" | "secondary" | "warning";
  className?: string;
}

export const StatCard3D: React.FC<StatCard3DProps> = ({
  title,
  value,
  icon,
  trend,
  iconBg = "primary",
  className,
}) => {
  const iconBgClasses = {
    primary: "bg-primary/10 dark:bg-primary/20 text-primary",
    secondary: "bg-pink-50 dark:bg-pink-900/30 text-pink-500 dark:text-pink-400",
    warning: "bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400",
  };

  return (
    <motion.div
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={cn(
        "relative bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 group border border-gray-100 dark:border-gray-700",
        className
      )}
    >
      <div className="flex items-start justify-between mb-5">
        <div
          className={cn(
            "w-12 h-12 rounded-xl flex items-center justify-center transition-colors",
            iconBgClasses[iconBg]
          )}
        >
          <div className="text-xl">{icon}</div>
        </div>
        {trend && (
          <div
            className={cn(
              "flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full",
              trend.isPositive
                ? "bg-primary/10 dark:bg-primary/20 text-primary"
                : "bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400"
            )}
          >
            <span className="text-[10px]">{trend.isPositive ? "↑" : "↓"}</span>
            <span>{trend.value}</span>
          </div>
        )}
      </div>
      <div className="space-y-1">
        <div className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
          {value}
        </div>
        <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">{title}</div>
      </div>
    </motion.div>
  );
};
