"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface RadialGaugeProps {
  value: number;
  maxValue?: number;
  size?: number;
  strokeWidth?: number;
  className?: string;
  showValue?: boolean;
  color?: string;
}

export const RadialGauge: React.FC<RadialGaugeProps> = ({
  value,
  maxValue = 10,
  size = 120,
  strokeWidth = 12,
  className,
  showValue = true,
  color,
}) => {
  const percentage = Math.min((value / maxValue) * 100, 100);
  const radius = (size - strokeWidth) / 2;

  const getColor = () => {
    if (color) return color;
    if (value >= 8.5) return "#0066CC"; // primary
    if (value >= 7.0) return "#EC4899"; // pink
    return "#F59E0B"; // orange
  };

  const gaugeColor = getColor();
  const centerX = size / 2;
  const centerY = size / 2; // Center of the full circle
  
  // SVG height for semi-circle (bottom half)
  const svgHeight = size / 2 + strokeWidth / 2;

  // For a semi-circle at the bottom:
  // Start at left (180°) and end at right (0° or 360°)
  // In SVG coordinate system: 0° is at 3 o'clock, 90° is at 12 o'clock
  // We want: 180° (left) to 0° (right) at the bottom
  
  const startAngle = 180; // Left side
  const endAngle = 0;     // Right side
  
  // Convert to radians, adjusting for SVG's coordinate system
  // SVG 0° is at 3 o'clock, so we subtract 90° to align with standard math
  const toRadians = (deg: number) => ((deg - 90) * Math.PI) / 180;
  
  const startAngleRad = toRadians(startAngle);
  const endAngleRad = toRadians(endAngle);
  
  // Calculate start and end points
  const startX = centerX + radius * Math.cos(startAngleRad);
  const startY = centerY + radius * Math.sin(startAngleRad);
  const endX = centerX + radius * Math.cos(endAngleRad);
  const endY = centerY + radius * Math.sin(endAngleRad);
  
  // Calculate filled arc endpoint
  // Handle wrap-around: if endAngle < startAngle, we need to add 360
  let filledAngle = startAngle - (percentage / 100) * (startAngle - endAngle);
  if (filledAngle < 0) filledAngle += 360;
  
  const filledAngleRad = toRadians(filledAngle);
  const filledX = centerX + radius * Math.cos(filledAngleRad);
  const filledY = centerY + radius * Math.sin(filledAngleRad);

  // Large arc flag: 1 if the arc spans more than 180 degrees
  const largeArcFlag = percentage > 50 ? 1 : 0;

  return (
    <div className={cn("relative inline-flex items-center justify-center", className)}>
      <svg
        width={size}
        height={svgHeight}
        viewBox={`0 0 ${size} ${svgHeight}`}
        className="overflow-visible"
        style={{ display: "block" }}
      >
        {/* Background arc - full semi-circle from left to right */}
        <path
          d={`M ${startX} ${startY} A ${radius} ${radius} 0 0 1 ${endX} ${endY}`}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-gray-200 dark:text-gray-700"
          strokeLinecap="round"
        />
        {/* Value arc - filled portion */}
        <path
          d={`M ${startX} ${startY} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${filledX} ${filledY}`}
          fill="none"
          stroke={gaugeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      {showValue && (
        <div 
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{ 
            paddingTop: `${svgHeight * 0.5}px`
          }}
        >
          <div className="text-center">
            <div
              className="text-2xl font-bold leading-none"
              style={{ color: gaugeColor }}
            >
              {value.toFixed(1)}
            </div>
            <div className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5 leading-none">
              / {maxValue}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
