"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { FaArrowRight, FaEnvelope, FaLock, FaUser, FaBuilding } from "react-icons/fa";
import { RiShip2Fill } from "react-icons/ri";

const PRIMARY_COLOR = "#0B2B4A";
const ACCENT_COLOR = "#00B4D8";
const BG_DARK = "#0D1424";

export default function SignupPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    password: "",
  });

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ backgroundColor: BG_DARK }}>
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full blur-[120px]" style={{ backgroundColor: ACCENT_COLOR + "15" }}></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full blur-[120px]" style={{ backgroundColor: PRIMARY_COLOR + "30" }}></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-2xl bg-white/5 backdrop-blur-xl rounded-[2.5rem] border border-white/10 p-8 md:p-12 shadow-2xl"
      >
        <div className="text-center mb-10">
          <Link href="/" className="inline-flex items-center gap-2 mb-6 group">
            <div className="text-[#00B4D8] text-4xl group-hover:scale-110 transition-transform">
              <RiShip2Fill />
            </div>
            <span className="text-3xl font-bold tracking-tight text-white">marivisai</span>
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">Powering your fleet</h1>
          <p className="text-gray-400">Join the world's leading maritime operators using AI-powered intelligence.</p>
        </div>

        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-400 ml-1">First Name</label>
              <div className="relative">
                <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input 
                  type="text" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-white focus:border-[#00B4D8] outline-none transition-all placeholder:text-gray-600" 
                  placeholder="John" 
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-400 ml-1">Last Name</label>
              <div className="relative">
                <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input 
                  type="text" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-white focus:border-[#00B4D8] outline-none transition-all placeholder:text-gray-600" 
                  placeholder="Doe" 
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-400 ml-1">Work Email</label>
            <div className="relative">
              <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
              <input 
                type="email" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-white focus:border-[#00B4D8] outline-none transition-all placeholder:text-gray-600" 
                placeholder="john@company.com" 
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-400 ml-1">Company</label>
            <div className="relative">
              <FaBuilding className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
              <input 
                type="text" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-white focus:border-[#00B4D8] outline-none transition-all placeholder:text-gray-600" 
                placeholder="Maritime Logistics Inc." 
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-400 ml-1">Password</label>
            <div className="relative">
              <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
              <input 
                type="password" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-white focus:border-[#00B4D8] outline-none transition-all placeholder:text-gray-600" 
                placeholder="••••••••" 
              />
            </div>
          </div>

          <div className="flex items-start gap-3 px-1">
            <input type="checkbox" className="mt-1 w-4 h-4 rounded border-white/10 bg-white/5 text-[#00B4D8] focus:ring-0 cursor-pointer" />
            <p className="text-xs text-gray-500 leading-normal">
              I agree to the <Link href="/terms" className="text-[#00B4D8] hover:underline">Terms of Service</Link> and <Link href="/privacy" className="text-[#00B4D8] hover:underline">Privacy Policy</Link>, and consent to the processing of my operational data for safety analysis.
            </p>
          </div>

          <button className="w-full py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]" style={{ backgroundColor: ACCENT_COLOR, color: PRIMARY_COLOR }}>
            Create Account <FaArrowRight />
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-white/10 text-center">
          <p className="text-gray-400">
            Already have an account? <Link href="/login" className="text-[#00B4D8] font-bold hover:underline">Sign in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
