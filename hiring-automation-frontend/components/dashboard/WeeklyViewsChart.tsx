'use client';

import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useTheme } from '@/contexts/ThemeContext';

const data = [
  { day: 'Mon', profileViews: 120, companyViews: 80 },
  { day: 'Tue', profileViews: 150, companyViews: 90 },
  { day: 'Wed', profileViews: 180, companyViews: 110 },
  { day: 'Thu', profileViews: 140, companyViews: 95 },
  { day: 'Fri', profileViews: 200, companyViews: 130 },
  { day: 'Sat', profileViews: 160, companyViews: 100 },
  { day: 'Sun', profileViews: 130, companyViews: 85 },
];

export const WeeklyViewsChart: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const textColor = isDark ? '#D1D5DB' : '#6B7280';
  const bgColor = isDark ? '#1F2937' : '#fff';
  const borderColor = isDark ? '#374151' : '#E0E0E0';

  return (
    <div className="w-full">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Weekly Views</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">Profile and company view trends</p>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data}>
          <XAxis dataKey="day" tick={{ fill: textColor, fontSize: 12, fontWeight: 500 }} />
          <YAxis tick={{ fill: textColor, fontSize: 12, fontWeight: 500 }} />
          <Tooltip
            contentStyle={{
              backgroundColor: bgColor,
              border: `1px solid ${borderColor}`,
              borderRadius: '8px',
              color: isDark ? '#D1D5DB' : '#1F2937',
            }}
          />
          <Line
            type="monotone"
            dataKey="profileViews"
            stroke="#0066CC"
            strokeWidth={2}
            dot={{ fill: '#0066CC', r: 4 }}
            activeDot={{ r: 6 }}
            name="Profile Views"
          />
          <Line
            type="monotone"
            dataKey="companyViews"
            stroke="#EC4899"
            strokeWidth={2}
            dot={{ fill: '#EC4899', r: 4 }}
            activeDot={{ r: 6 }}
            name="Company Views"
          />
        </LineChart>
      </ResponsiveContainer>
      <div className="flex gap-4 justify-center mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-primary"></div>
          <span className="text-xs text-gray-600 dark:text-gray-400">Profile Views</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-pink-500"></div>
          <span className="text-xs text-gray-600 dark:text-gray-400">Company Views</span>
        </div>
      </div>
    </div>
  );
};
