"use client";

import React, { useState } from "react";

interface StepLoanDetailsProps {
  data: {
    loanType: string;
    profile: string;
    monthlyIncome: string;
    loanAmount: string;
  };
  updateData: (fields: Partial<StepLoanDetailsProps["data"]>) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function StepLoanDetails({ data, updateData, onNext, onBack }: StepLoanDetailsProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!data.loanType) {
      newErrors.loanType = "Please select a Loan Type";
    }

    if (!data.profile) {
      newErrors.profile = "Please select your Profile";
    }

    if (!data.monthlyIncome.trim()) {
      newErrors.monthlyIncome = "Monthly Income is required";
    } else if (isNaN(Number(data.monthlyIncome)) || Number(data.monthlyIncome) <= 0) {
      newErrors.monthlyIncome = "Enter a valid income amount";
    }

    if (!data.loanAmount.trim()) {
      newErrors.loanAmount = "Loan Amount is required";
    } else if (isNaN(Number(data.loanAmount)) || Number(data.loanAmount) <= 0) {
      newErrors.loanAmount = "Enter a valid loan amount";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onNext();
    }
  };

  const loanTypes = [
    "New Car Loan",
    "Pre owned car loan",
    "Balance Transfer + top up",
    "Car Loan top up",
    "Car Refinance",
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Loan Type */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Loan Type<span className="text-red-500">*</span>
        </label>
        <select
          className={`w-full px-4 py-3 rounded-lg border text-gray-900 bg-white focus:outline-none focus:ring-2 transition-all appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%236B7280%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:0.7em_auto] bg-[right_1rem_center] bg-no-repeat ${
            errors.loanType
              ? "border-red-500 focus:ring-red-200"
              : "border-gray-200 focus:border-blue-600 focus:ring-blue-100"
          }`}
          value={data.loanType}
          onChange={(e) => updateData({ loanType: e.target.value })}
        >
          <option value="">Select Loan Type</option>
          {loanTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        {errors.loanType && (
          <p className="text-xs text-red-500 mt-1 font-medium">{errors.loanType}</p>
        )}
      </div>

      {/* Profile */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Profile<span className="text-red-500">*</span>
        </label>
        <select
          className={`w-full px-4 py-3 rounded-lg border text-gray-900 bg-white focus:outline-none focus:ring-2 transition-all appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%236B7280%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:0.7em_auto] bg-[right_1rem_center] bg-no-repeat ${
            errors.profile
              ? "border-red-500 focus:ring-red-200"
              : "border-gray-200 focus:border-blue-600 focus:ring-blue-100"
          }`}
          value={data.profile}
          onChange={(e) => updateData({ profile: e.target.value })}
        >
          <option value="">Select Profile</option>
          <option value="Salaried">Salaried</option>
          <option value="Self-Employed">Self-Employed</option>
          <option value="Business">Business</option>
        </select>
        {errors.profile && (
          <p className="text-xs text-red-500 mt-1 font-medium">{errors.profile}</p>
        )}
      </div>

      {/* Monthly Income */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Monthly Income<span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <input
            type="text"
            className={`w-full px-4 py-3 rounded-lg border text-gray-900 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all ${
              errors.monthlyIncome
                ? "border-red-500 focus:ring-red-200"
                : "border-gray-200 focus:border-blue-600 focus:ring-blue-100"
            }`}
            placeholder="e.g. 50000"
            value={data.monthlyIncome}
            onChange={(e) =>
              updateData({ monthlyIncome: e.target.value.replace(/\D/g, "") })
            }
          />
        </div>
        {errors.monthlyIncome && (
          <p className="text-xs text-red-500 mt-1 font-medium">{errors.monthlyIncome}</p>
        )}
      </div>

      {/* Loan Amount */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Loan Amount<span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <input
            type="text"
            className={`w-full px-4 py-3 rounded-lg border text-gray-900 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all ${
              errors.loanAmount
                ? "border-red-500 focus:ring-red-200"
                : "border-gray-200 focus:border-blue-600 focus:ring-blue-100"
            }`}
            placeholder="e.g. 500000"
            value={data.loanAmount}
            onChange={(e) =>
              updateData({ loanAmount: e.target.value.replace(/\D/g, "") })
            }
          />
        </div>
        {errors.loanAmount && (
          <p className="text-xs text-red-500 mt-1 font-medium">{errors.loanAmount}</p>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-4">
        <button
          type="button"
          onClick={onBack}
          className="px-6 py-2.5 border border-[#004bb2] hover:bg-blue-50 text-[#004bb2] font-semibold rounded-lg shadow-sm transition-all active:scale-95"
        >
          BACK
        </button>
        <button
          type="submit"
          className="px-6 py-2.5 bg-[#004bb2] hover:bg-[#003884] text-white font-semibold rounded-lg shadow-md transition-all active:scale-95"
        >
          NEXT
        </button>
      </div>
    </form>
  );
}
