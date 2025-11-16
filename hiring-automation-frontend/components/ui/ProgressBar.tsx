"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  maxValue?: number;
  label?: string;
  showLabel?: boolean;
  showValue?: boolean;
  height?: "sm" | "md" | "lg";
  color?: string;
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  maxValue = 10,
  label,
  showLabel = true,
  showValue = true,
  height = "md",
  color,
  className,
}) => {
  const percentage = Math.min((value / maxValue) * 100, 100);

  const getColor = () => {
    if (color) return color;
    if (value >= 8.5) return "#0066CC"; // primary
    if (value >= 7.0) return "#EC4899"; // pink
    return "#F59E0B"; // orange
  };

  const heightClasses = {
    sm: "h-2",
    md: "h-3",
    lg: "h-4",
  };

  const barColor = getColor();

  return (
    <div className={cn("w-full", className)}>
      {(showLabel || showValue) && (
        <div className="flex items-center justify-between mb-2">
          {showLabel && label && (
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {label}
            </span>
          )}
          {showValue && (
            <span
              className="text-sm font-semibold"
              style={{ color: barColor }}
            >
              {value.toFixed(1)} / {maxValue.toFixed(1)}
            </span>
          )}
        </div>
      )}
      <div
        className={cn(
          "w-full rounded-full overflow-hidden bg-gray-200 dark:bg-gray-700",
          heightClasses[height]
        )}
      >
        <div
          className={cn(
            "rounded-full transition-all duration-1000 ease-out",
            heightClasses[height]
          )}
          style={{
            width: `${percentage}%`,
            backgroundColor: barColor,
          }}
        />
      </div>
    </div>
  );
};

