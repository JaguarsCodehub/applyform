import Image from "next/image";
import MultiStepForm from "./components/MultiStepForm";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Top Section: Hero + Form Split Screen */}
      <div className="flex flex-col lg:flex-row flex-1 w-full min-h-screen">
        {/* Left Side: Hero Image Background with Overlay Branding */}
        <div 
          className="lg:w-[40%] bg-[#cfdb00] bg-[url('/hero.jpg')] bg-cover bg-center min-h-[350px] lg:min-h-screen relative flex flex-col justify-between p-8 lg:p-12 text-white"
        >
          {/* Transparent dark overlay for better text contrast if needed */}
          <div className="absolute inset-0 bg-black/10 mix-blend-multiply pointer-events-none rounded-b-2xl lg:rounded-none"></div>

          {/* Logo & Header content overlay (optional if not baked into the image) */}
          <div className="relative z-10 flex flex-col h-full justify-between">
            {/* Top Logo Area */}
            <div>
              {/* Optional: Add text logo fallback if not in image */}
            </div>

            {/* Bottom Bullet Points overlay if needed */}
            <div className="mt-auto">
              {/* Optional: Overlay features if not in image */}
            </div>
          </div>
        </div>

        {/* Right Side: Form Area */}
        <div className="lg:w-[60%] flex items-center justify-center p-4 sm:p-8 lg:p-16 bg-white lg:bg-gray-50">
          <div className="w-full max-w-2xl">
            <MultiStepForm />
          </div>
        </div>
      </div>

      {/* Feature Icons Section */}
      <div className="bg-white py-16 px-4 border-t border-gray-100">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {/* Feature 1 */}
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-[#e1f5fe] rounded-full flex items-center justify-center mb-4 transition-transform hover:scale-105">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="font-bold text-gray-900 text-lg">Swift</h3>
            <p className="text-sm text-gray-500 mt-1">Digital Application Process</p>
          </div>

          {/* Feature 2 */}
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-[#efebe9] rounded-full flex items-center justify-center mb-4 transition-transform hover:scale-105">
              <svg className="w-8 h-8 text-[#8d6e63]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 className="font-bold text-gray-900 text-lg">Unlock</h3>
            <p className="text-sm text-gray-500 mt-1">For Higher Funding Amount</p>
          </div>

          {/* Feature 3 */}
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-[#e8f5e9] rounded-full flex items-center justify-center mb-4 transition-transform hover:scale-105">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="font-bold text-gray-900 text-lg">Flexible</h3>
            <p className="text-sm text-gray-500 mt-1">Repayment Tenure</p>
          </div>

          {/* Feature 4 */}
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-[#f3e5f5] rounded-full flex items-center justify-center mb-4 transition-transform hover:scale-105">
              <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="font-bold text-gray-900 text-lg">Hassles-Free</h3>
            <p className="text-sm text-gray-500 mt-1">Documentation Process</p>
          </div>
        </div>
      </div>

      {/* Popular Reasons to Loan Grid Section */}
      <div className="bg-gray-50 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-12">Popular Reasons to Loan</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1: Working Capital */}
            <div className="bg-[#1e5aa8] text-white p-6 rounded-2xl flex flex-col justify-between min-h-[220px] transition-transform hover:-translate-y-1 shadow-lg">
              <div>
                <h3 className="text-xl font-bold text-[#cddc39]">Working Capital</h3>
                <p className="text-sm opacity-90 mt-2">For all your Business items.</p>
              </div>
              <div className="mt-4 self-end">
                <span className="text-xs font-semibold px-3 py-1 bg-white/20 rounded-full">Apply Now →</span>
              </div>
            </div>

            {/* Card 2: Debt Consolidation */}
            <div className="bg-[#154687] text-white p-6 rounded-2xl flex flex-col justify-between min-h-[220px] transition-transform hover:-translate-y-1 shadow-lg">
              <div>
                <h3 className="text-xl font-bold text-white">Consolidate your debt</h3>
                <p className="text-sm opacity-90 mt-2">Feel optimistic about your financial future</p>
              </div>
              <div className="mt-4 self-end">
                <span className="text-xs font-semibold px-3 py-1 bg-white/20 rounded-full">Apply Now →</span>
              </div>
            </div>

            {/* Card 3: Need a new car */}
            <div className="bg-[#cddc39] text-[#154687] p-6 rounded-2xl flex flex-col justify-between min-h-[220px] transition-transform hover:-translate-y-1 shadow-lg">
              <div>
                <h3 className="text-xl font-bold">Need a new car?</h3>
                <p className="text-sm opacity-90 mt-2 text-gray-800">Secure a better deal with a loan</p>
              </div>
              <div className="mt-4 self-end">
                <span className="text-xs font-semibold px-3 py-1 bg-black/10 rounded-full">Apply Now →</span>
              </div>
            </div>

            {/* Card 4: Home improvement */}
            <div className="bg-[#d4e157] text-[#154687] p-6 rounded-2xl flex flex-col justify-between min-h-[220px] transition-transform hover:-translate-y-1 shadow-lg">
              <div>
                <h3 className="text-xl font-bold">Home improvement</h3>
                <p className="text-sm opacity-90 mt-2 text-gray-800">Spruce up your property</p>
              </div>
              <div className="mt-4 self-end">
                <span className="text-xs font-semibold px-3 py-1 bg-black/10 rounded-full">Apply Now →</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 px-4 text-center text-xs border-t border-gray-800">
        <p>© 2026 Butterfly Fintech. All rights reserved.</p>
      </footer>
    </div>
  );
}
