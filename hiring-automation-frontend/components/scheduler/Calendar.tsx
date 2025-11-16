'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns';

interface CalendarProps {
  onDateSelect: (date: Date) => void;
  selectedDate?: Date;
  availableSlots?: Date[];
}

export const Calendar: React.FC<CalendarProps> = ({ onDateSelect, selectedDate, availableSlots = [] }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const isAvailable = (date: Date) => {
    return availableSlots.some(slot => isSameDay(slot, date));
  };

  const isSelected = (date: Date) => {
    return selectedDate && isSameDay(date, selectedDate);
  };

  const goToPreviousMonth = () => {
    setCurrentMonth(subMonths(currentMonth, 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Get first day of month to pad calendar
  const firstDayOfWeek = monthStart.getDay();
  const paddingDays = Array(firstDayOfWeek).fill(null);

  return (
    <div className="bg-white rounded-card shadow-card p-6">
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={goToPreviousMonth}
          className="p-2 hover:bg-neutral-bg rounded-lg transition-colors"
        >
          ←
        </button>
        <h3 className="text-lg font-bold text-neutral-text">
          {format(currentMonth, 'MMMM yyyy')}
        </h3>
        <button
          onClick={goToNextMonth}
          className="p-2 hover:bg-neutral-bg rounded-lg transition-colors"
        >
          →
        </button>
      </div>

      <div className="grid grid-cols-7 gap-2 mb-2">
        {weekDays.map(day => (
          <div key={day} className="text-center text-sm font-semibold text-neutral-text py-2">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {paddingDays.map((_, index) => (
          <div key={`pad-${index}`} className="aspect-square"></div>
        ))}
        {daysInMonth.map(day => {
          const available = isAvailable(day);
          const selected = isSelected(day);
          
          return (
            <motion.button
              key={day.toString()}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onDateSelect(day)}
              className={`
                aspect-square rounded-lg text-sm font-medium transition-all
                ${selected
                  ? 'bg-primary text-white'
                  : available
                  ? 'bg-primary/10 text-primary border-2 border-primary'
                  : 'bg-neutral-bg text-neutral-text hover:bg-neutral-border'
                }
              `}
            >
              {format(day, 'd')}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

