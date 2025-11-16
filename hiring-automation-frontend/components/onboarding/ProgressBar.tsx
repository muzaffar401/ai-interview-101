import React from 'react';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
  labels: string[];
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep, totalSteps, labels }) => {
  const percentage = (currentStep / totalSteps) * 100;

  return (
    <div className="w-full mb-8">
      <div className="flex justify-between items-center mb-2">
        {labels.map((label, index) => (
          <span
            key={index}
            className={`text-xs font-medium ${
              index < currentStep ? 'text-primary' : 'text-neutral-text'
            }`}
          >
            {label}
          </span>
        ))}
      </div>
      <div className="w-full h-2 bg-neutral-bg rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary via-primary-light to-pink-500 transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

