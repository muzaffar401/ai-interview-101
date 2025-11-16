"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: "sm" | "md" | "lg" | "xl";
  variant?: "default" | "elevated" | "outlined" | "minimal";
}

export const Card: React.FC<CardProps> = ({
  children,
  className = "",
  hover = false,
  padding = "md",
  variant = "default",
}) => {
  const paddingClasses = {
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
    xl: "p-10",
  };

  const variantClasses = {
    default:
      "bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm",
    elevated:
      "bg-white dark:bg-gray-800 shadow-lg dark:shadow-gray-900/50 border-0",
    outlined:
      "bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700",
    minimal: "bg-white dark:bg-gray-800 border-0 shadow-none",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      whileHover={hover ? { y: -2, transition: { duration: 0.2 } } : {}}
      className={cn(
        "rounded-xl transition-all duration-200",
        paddingClasses[padding],
        variantClasses[variant],
        hover && "cursor-pointer",
        className
      )}
    >
      {children}
    </motion.div>
  );
};
