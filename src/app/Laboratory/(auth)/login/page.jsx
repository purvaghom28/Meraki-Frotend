"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LabLoginPage() {
  const router = useRouter();
  const [labId, setLabId] = useState("LAB-001");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    // Later connect with labApi.js
    router.push("/Laboratory"); // ✅ Redirect to Lab Dashboard
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-indigo-50 to-cyan-50 flex items-center justify-center p-6">
      <div className="max-w-6xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 border border-white/20">
        
        {/* ✅ Left Branding Section */}
        <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-12 text-white flex flex-col justify-center">
          <h1 className="text-4xl font-bold mb-4">Meraki HMS</h1>
          <p className="opacity-90 mb-10">
            Welcome to Smart Healthcare System Lab Portal
          </p>

          <div className="space-y-6">
            <div>
              <p className="text-3xl font-bold">300+</p>
              <p className="text-sm opacity-80">Daily Tests</p>
            </div>

            <div>
              <p className="text-3xl font-bold">99.9%</p>
              <p className="text-sm opacity-80">Accuracy</p>
            </div>

            <div>
              <p className="text-3xl font-bold">ISO-Certified</p>
              <p className="text-sm opacity-80">Lab Setup</p>
            </div>
          </div>
        </div>

        {/* ✅ Right Login Form */}
        <div className="p-12 flex flex-col justify-center">
          <button className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full mb-6 font-medium flex gap-2 justify-center items-center">
            🔐 Secure Login Portal
          </button>

          <h2 className="text-3xl font-bold text-gray-900 mb-4">Lab Technician Login</h2>
          <p className="text-gray-600 mb-8">
            Enter your credentials to continue
          </p>

          <form onSubmit={handleLogin} className="space-y-6">
            {/* Lab ID */}
            <div>
              <label className="text-gray-700 font-medium">
                Lab ID <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={labId}
                onChange={(e) => setLabId(e.target.value)}
                className="mt-2 w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-gray-700 font-medium">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                placeholder="lab@hospital.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="text-gray-700 font-medium">
                Password <span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
            >
              Sign In to Lab Dashboard
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
