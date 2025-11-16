'use client';

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useTheme } from '@/contexts/ThemeContext';

const data = [
  { day: 'Mon', sent: 42, interview: 12 },
  { day: 'Tue', sent: 35, interview: 10 },
  { day: 'Wed', sent: 50, interview: 15 },
  { day: 'Thu', sent: 38, interview: 12 },
  { day: 'Fri', sent: 45, interview: 18 },
  { day: 'Sat', sent: 28, interview: 8 },
  { day: 'Sun', sent: 20, interview: 5 },
];

export const VacancyChart: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const textColor = isDark ? '#D1D5DB' : '#6B7280';
  const bgColor = isDark ? '#1F2937' : '#fff';
  const borderColor = isDark ? '#374151' : '#E0E0E0';

  return (
    <div className="w-full">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Vacancy Statistics</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">Weekly application and interview trends</p>
      </div>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <XAxis dataKey="day" tick={{ fill: textColor, fontSize: 12, fontWeight: 500 }} />
          <YAxis tick={{ fill: textColor, fontSize: 12, fontWeight: 500 }} />
          <Tooltip
            contentStyle={{
              backgroundColor: bgColor,
              border: `1px solid ${borderColor}`,
              borderRadius: '8px',
              color: isDark ? '#D1D5DB' : '#1F2937',
            }}
            formatter={(value: any, name: string) => {
              if (name === 'Application Sent') {
                return [`${value} Application Sent`, name];
              }
              return [value, name];
            }}
          />
          <Bar dataKey="sent" radius={[8, 8, 0, 0]} name="Application Sent">
            {data.map((entry, index) => (
              <Cell key={`cell-sent-${index}`} fill="#0066CC" />
            ))}
          </Bar>
          <Bar dataKey="interview" radius={[8, 8, 0, 0]} name="Interview">
            {data.map((entry, index) => (
              <Cell key={`cell-interview-${index}`} fill="#EC4899" />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="flex gap-4 justify-center mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-primary"></div>
          <span className="text-xs text-gray-600 dark:text-gray-400">Applications Sent</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-pink-500"></div>
          <span className="text-xs text-gray-600 dark:text-gray-400">Interview</span>
        </div>
      </div>
    </div>
  );
};
