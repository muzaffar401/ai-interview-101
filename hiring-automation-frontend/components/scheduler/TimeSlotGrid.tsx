'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface TimeSlot {
  time: string;
  available: boolean;
}

interface TimeSlotGridProps {
  slots: TimeSlot[];
  selectedSlot?: string;
  onSlotSelect: (time: string) => void;
}

export const TimeSlotGrid: React.FC<TimeSlotGridProps> = ({ slots, selectedSlot, onSlotSelect }) => {
  return (
    <div className="grid grid-cols-3 gap-3">
      {slots.map((slot) => (
        <motion.button
          key={slot.time}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => slot.available && onSlotSelect(slot.time)}
          disabled={!slot.available}
          className={`
            p-4 rounded-lg border-2 text-sm font-medium transition-all
            ${selectedSlot === slot.time
              ? 'border-primary bg-primary text-white'
              : slot.available
              ? 'border-primary/30 bg-primary/5 text-primary hover:border-primary hover:bg-primary/10'
              : 'border-neutral-border bg-neutral-bg text-neutral-text cursor-not-allowed opacity-50'
            }
          `}
        >
          {slot.time}
        </motion.button>
      ))}
    </div>
  );
};

