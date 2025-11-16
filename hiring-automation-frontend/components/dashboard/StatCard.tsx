'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  is3D?: boolean;
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, icon, trend, is3D = false }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05, rotateY: is3D ? 5 : 0 }}
      className="relative"
      style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
    >
      <Card className="p-6 hover:shadow-hover transition-all">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
            is3D ? 'bg-primary/10' : 'bg-neutral-bg'
          }`}>
            <div className="text-primary text-xl">{icon}</div>
          </div>
          {trend && (
            <div className={`flex items-center gap-1 text-sm ${
              trend.isPositive ? 'text-success' : 'text-red-500'
            }`}>
              <span>{trend.isPositive ? '↑' : '↓'}</span>
              <span>{trend.value}</span>
            </div>
          )}
        </div>
        <div className="text-3xl font-bold text-neutral-text mb-1">{value}</div>
        <div className="text-sm text-neutral-text">{title}</div>
      </Card>
    </motion.div>
  );
};

