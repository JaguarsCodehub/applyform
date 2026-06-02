"use client";

import React from "react";

interface StepIndicatorProps {
  currentStep: number; // 1, 2, or 3
}

export default function StepIndicator({ currentStep }: StepIndicatorProps) {
  const steps = [
    { number: 1, label: "Personal Info" },
    { number: 2, label: "Loan Details" },
    { number: 3, label: "Bank Statements" },
  ];

  // Calculate percentage: Step 1 (0% completed, showing 33% like screenshot), Step 2 (67%), Step 3 (100% or 100% upon submit)
  // Let's match the screenshots exactly:
  // Step 1 screenshot shows: 0% or 33%? The screenshot 2 shows "33%" progress bar on Step 2.
  // Wait, let's look at Screenshot 1: it shows progress bar on Step 1, it's not colored or very low.
  // Screenshot 2 (Step 2: Loan Details) shows progress bar at "33%".
  // Screenshot 3 (Step 3: Bank Statements) shows progress bar at "67%".
  // So progress is: Step 1 = 0% (or 10%), Step 2 = 33%, Step 3 = 67%, Success = 100%.
  let progressPercentage = 0;
  if (currentStep === 1) progressPercentage = 10;
  else if (currentStep === 2) progressPercentage = 33;
  else if (currentStep === 3) progressPercentage = 67;

  return (
    <div className="w-full mb-8">
      {/* Steps Numbers & Labels */}
      <div className="flex justify-between items-center relative mb-4">
        {steps.map((step) => {
          const isActive = currentStep === step.number;
          const isCompleted = currentStep > step.number;

          return (
            <div key={step.number} className="flex flex-col items-center flex-1 z-10">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm border-2 transition-all duration-300 ${
                  isActive
                    ? "bg-blue-50 border-blue-600 text-blue-600 shadow-[0_0_10px_rgba(37,99,235,0.2)]"
                    : isCompleted
                    ? "bg-blue-600 border-blue-600 text-white"
                    : "bg-white border-gray-200 text-gray-400"
                }`}
              >
                {step.number}
              </div>
              <span
                className={`mt-2 text-xs font-medium transition-colors duration-300 ${
                  isActive ? "text-gray-900 font-bold" : "text-gray-400"
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
        <div
          className="bg-blue-600 h-full text-[9px] font-bold text-white flex items-center justify-center transition-all duration-500 ease-out"
          style={{ width: `${progressPercentage}%` }}
        >
          {progressPercentage > 10 && `${progressPercentage}%`}
        </div>
      </div>
    </div>
  );
}
