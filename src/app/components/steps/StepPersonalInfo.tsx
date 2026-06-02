"use client";

import React, { useState } from "react";

interface StepPersonalInfoProps {
  data: {
    fullName: string;
    phone: string;
    email: string;
    pan: string;
    dob: string;
    gender: string;
  };
  updateData: (fields: Partial<StepPersonalInfoProps["data"]>) => void;
  onNext: () => void;
}

export default function StepPersonalInfo({ data, updateData, onNext }: StepPersonalInfoProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!data.fullName.trim()) {
      newErrors.fullName = "Full Name is required";
    }

    if (!data.phone.trim()) {
      newErrors.phone = "Phone Number is required";
    } else if (!/^\d{10}$/.test(data.phone.replace(/[\s-]/g, ""))) {
      newErrors.phone = "Enter a valid 10-digit phone number";
    }

    if (!data.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(data.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!data.pan.trim()) {
      newErrors.pan = "PAN Number is required";
    } else if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/i.test(data.pan.trim())) {
      newErrors.pan = "Enter a valid PAN (e.g., ABCDE1234F)";
    }

    if (!data.dob) {
      newErrors.dob = "Date of Birth is required";
    } else {
      // Basic age validation or just checking if it is a valid date
      const birthDate = new Date(data.dob);
      const today = new Date();
      if (birthDate >= today) {
        newErrors.dob = "Date of Birth must be in the past";
      }
    }

    if (!data.gender) {
      newErrors.gender = "Gender is required";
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

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Full Name */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Full Name<span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <input
            type="text"
            className={`w-full px-4 py-3 rounded-lg border text-gray-900 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all ${
              errors.fullName
                ? "border-red-500 focus:ring-red-200"
                : "border-gray-200 focus:border-blue-600 focus:ring-blue-100"
            }`}
            placeholder="Full Name"
            value={data.fullName}
            onChange={(e) => updateData({ fullName: e.target.value })}
          />
        </div>
        {errors.fullName && (
          <p className="text-xs text-red-500 mt-1 font-medium">{errors.fullName}</p>
        )}
      </div>

      {/* Phone Number */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Phone Number<span className="text-red-500">*</span>
        </label>
        <div className="relative flex">
          <div className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-gray-200 bg-gray-50 text-gray-500 text-sm">
            🇮🇳 +91
          </div>
          <input
            type="tel"
            className={`w-full px-4 py-3 rounded-r-lg border text-gray-900 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all ${
              errors.phone
                ? "border-red-500 focus:ring-red-200"
                : "border-gray-200 focus:border-blue-600 focus:ring-blue-100"
            }`}
            placeholder="Enter Phone Number"
            maxLength={10}
            value={data.phone}
            onChange={(e) =>
              updateData({ phone: e.target.value.replace(/\D/g, "") })
            }
          />
        </div>
        {errors.phone && (
          <p className="text-xs text-red-500 mt-1 font-medium">{errors.phone}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Email<span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          className={`w-full px-4 py-3 rounded-lg border text-gray-900 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all ${
            errors.email
              ? "border-red-500 focus:ring-red-200"
              : "border-gray-200 focus:border-blue-600 focus:ring-blue-100"
          }`}
          placeholder="example@mail.com"
          value={data.email}
          onChange={(e) => updateData({ email: e.target.value })}
        />
        {errors.email && (
          <p className="text-xs text-red-500 mt-1 font-medium">{errors.email}</p>
        )}
      </div>

      {/* PAN Number */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          PAN Number<span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          className={`w-full px-4 py-3 rounded-lg border uppercase text-gray-900 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all ${
            errors.pan
              ? "border-red-500 focus:ring-red-200"
              : "border-gray-200 focus:border-blue-600 focus:ring-blue-100"
          }`}
          placeholder="AAAPA1234A"
          maxLength={10}
          value={data.pan}
          onChange={(e) => updateData({ pan: e.target.value.toUpperCase() })}
        />
        {errors.pan && (
          <p className="text-xs text-red-500 mt-1 font-medium">{errors.pan}</p>
        )}
      </div>

      {/* Date of Birth */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Date of Birth<span className="text-red-500">*</span>
        </label>
        <input
          type="date"
          className={`w-full px-4 py-3 rounded-lg border text-gray-900 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all ${
            errors.dob
              ? "border-red-500 focus:ring-red-200"
              : "border-gray-200 focus:border-blue-600 focus:ring-blue-100"
          }`}
          value={data.dob}
          onChange={(e) => updateData({ dob: e.target.value })}
        />
        {errors.dob && (
          <p className="text-xs text-red-500 mt-1 font-medium">{errors.dob}</p>
        )}
      </div>

      {/* Gender */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Gender<span className="text-red-500">*</span>
        </label>
        <select
          className={`w-full px-4 py-3 rounded-lg border text-gray-900 bg-white focus:outline-none focus:ring-2 transition-all appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%236B7280%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:0.7em_auto] bg-[right_1rem_center] bg-no-repeat ${
            errors.gender
              ? "border-red-500 focus:ring-red-200"
              : "border-gray-200 focus:border-blue-600 focus:ring-blue-100"
          }`}
          value={data.gender}
          onChange={(e) => updateData({ gender: e.target.value })}
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        {errors.gender && (
          <p className="text-xs text-red-500 mt-1 font-medium">{errors.gender}</p>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-end pt-4">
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
