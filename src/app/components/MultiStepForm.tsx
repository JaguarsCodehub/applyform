"use client";

import React, { useState } from "react";
import StepIndicator from "./StepIndicator";
import StepPersonalInfo from "./steps/StepPersonalInfo";
import StepLoanDetails from "./steps/StepLoanDetails";
import StepConsent from "./steps/StepConsent";

export default function MultiStepForm() {
  const [step, setStep] = useState<number | "success">(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [scriptUrlNotSet, setScriptUrlNotSet] = useState(false);

  const [formData, setFormData] = useState({
    // Step 1
    fullName: "",
    phone: "",
    email: "",
    pan: "",
    dob: "",
    gender: "",
    // Step 2
    loanType: "",
    profile: "",
    monthlyIncome: "",
    loanAmount: "",
    // Step 3
    consent: false,
  });

  const updateFormData = (fields: Partial<typeof formData>) => {
    setFormData((prev) => ({ ...prev, ...fields }));
  };

  const handleNext = () => {
    if (typeof step === "number" && step < 3) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (typeof step === "number" && step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setSubmitError("");
    setScriptUrlNotSet(false);

    const appsScriptUrl = process.env.NEXT_PUBLIC_APPS_SCRIPT_URL;

    if (!appsScriptUrl) {
      console.warn("NEXT_PUBLIC_APPS_SCRIPT_URL environment variable is not defined.");
      // We will simulate a successful submission but let the success page know it was a simulation.
      setTimeout(() => {
        setIsSubmitting(false);
        setScriptUrlNotSet(true);
        setStep("success");
      }, 1000);
      return;
    }

    try {
      // Send data to Apps Script Web App
      const response = await fetch(appsScriptUrl, {
        method: "POST",
        mode: "no-cors", // Apps Script redirects can sometimes trigger CORS errors, no-cors handles simple request/response
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      // With mode: "no-cors", response.status is 0 and we can't read response.json().
      // This is expected and normal for Apps Script Web Apps when accessed cross-origin.
      // So we assume success if no network error occurred.
      setIsSubmitting(false);
      setStep("success");
    } catch (err: any) {
      console.error("Submission failed:", err);
      setSubmitError("Failed to submit form. Please check your connection and try again.");
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      fullName: "",
      phone: "",
      email: "",
      pan: "",
      dob: "",
      gender: "",
      loanType: "",
      profile: "",
      monthlyIncome: "",
      loanAmount: "",
      consent: false,
    });
    setStep(1);
    setSubmitError("");
    setScriptUrlNotSet(false);
  };

  return (
    <div className="w-full bg-white/95 backdrop-blur-md rounded-2xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.55)] border border-white/60 ring-8 ring-white/10 p-6 md:p-10 transition-all duration-300">
      {step !== "success" && (
        <>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Welcome Back!</h2>
            <p className="text-sm text-gray-500 mt-1">Please fill in the details below to proceed.</p>
          </div>

          <StepIndicator currentStep={step as number} />

          {submitError && (
            <div className="mb-6 p-4 bg-red-50 rounded-lg border border-red-200 text-sm text-red-600 font-medium">
              {submitError}
            </div>
          )}

          {step === 1 && (
            <StepPersonalInfo
              data={formData}
              updateData={updateFormData}
              onNext={handleNext}
            />
          )}

          {step === 2 && (
            <StepLoanDetails
              data={formData}
              updateData={updateFormData}
              onNext={handleNext}
              onBack={handleBack}
            />
          )}

          {step === 3 && (
            <StepConsent
              data={formData}
              updateData={updateFormData}
              onSubmit={handleSubmit}
              onBack={handleBack}
              isSubmitting={isSubmitting}
            />
          )}
        </>
      )}

      {step === "success" && (
        <div className="flex flex-col items-center justify-center text-center py-8">
          <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mb-6 border border-green-200 animate-bounce">
            <svg
              className="w-10 h-10 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                d="M5 13l4 4L19 7"
              ></path>
            </svg>
          </div>

          <h2 className="text-2xl font-bold text-gray-900">Thank You!</h2>
          <p className="text-gray-500 mt-2 max-w-md">
            Your details have been successfully submitted. Our loan expert will get in touch with you shortly.
          </p>

          {scriptUrlNotSet && (
            <div className="mt-6 p-4 bg-amber-50 rounded-lg border border-amber-200 text-xs text-amber-800 text-left max-w-md">
              <span className="font-semibold block mb-1">🛠️ Developer Note:</span>
              The form is valid and ready, but `NEXT_PUBLIC_APPS_SCRIPT_URL` is not set in `.env.local`. 
              Follow the instructions in the setup walkthrough to connect your Google Sheet.
            </div>
          )}

          <button
            onClick={resetForm}
            className="mt-8 px-6 py-2.5 bg-[#004bb2] hover:bg-[#003884] text-white font-semibold rounded-lg shadow-md transition-all active:scale-95"
          >
            Submit Another Application
          </button>
        </div>
      )}
    </div>
  );
}
