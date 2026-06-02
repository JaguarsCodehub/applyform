"use client";

import React, { useState } from "react";

interface StepConsentProps {
  data: {
    consent: boolean;
  };
  updateData: (fields: Partial<StepConsentProps["data"]>) => void;
  onSubmit: () => void;
  onBack: () => void;
  isSubmitting: boolean;
}

export default function StepConsent({
  data,
  updateData,
  onSubmit,
  onBack,
  isSubmitting,
}: StepConsentProps) {
  const [error, setError] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!data.consent) {
      setError("You must authorize the notification consent to proceed.");
      return;
    }
    setError("");
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Consent Checkbox */}
      <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-gray-200 transition-colors">
        <div className="flex items-center h-5 mt-0.5">
          <input
            id="consent"
            type="checkbox"
            className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
            checked={data.consent}
            onChange={(e) => {
              updateData({ consent: e.target.checked });
              if (e.target.checked) setError("");
            }}
          />
        </div>
        <label htmlFor="consent" className="text-sm font-semibold text-gray-700 select-none cursor-pointer leading-relaxed">
          I hereby authorize to receive notifications on SMS, RCS Messages, Promotional or Information Messages
        </label>
      </div>

      {errorsDisplay()}

      {/* Navigation & Submit Buttons */}
      <div className="space-y-3 pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3.5 bg-[#004bb2] hover:bg-[#003884] disabled:bg-blue-300 text-white font-bold rounded-lg shadow-md transition-all active:scale-98 flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <svg
                className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              SUBMITTING...
            </>
          ) : (
            "SUBMIT"
          )}
        </button>

        <button
          type="button"
          onClick={onBack}
          disabled={isSubmitting}
          className="w-24 py-2 border border-[#004bb2] hover:bg-blue-50 text-[#004bb2] font-semibold rounded-lg shadow-sm transition-all active:scale-95 disabled:opacity-50"
        >
          BACK
        </button>
      </div>
    </form>
  );

  function errorsDisplay() {
    if (!error) return null;
    return <p className="text-xs text-red-500 font-medium">{error}</p>;
  }
}
