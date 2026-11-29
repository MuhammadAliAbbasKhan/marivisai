"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { FaArrowRight, FaEnvelope, FaLock } from "react-icons/fa";
import { RiShip2Fill } from "react-icons/ri";

const PRIMARY_COLOR = "#0B2B4A";
const ACCENT_COLOR = "#00B4D8";
const BG_DARK = "#0D1424";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ backgroundColor: BG_DARK }}>
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full blur-[120px]" style={{ backgroundColor: ACCENT_COLOR + "15" }}></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full blur-[120px]" style={{ backgroundColor: PRIMARY_COLOR + "30" }}></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md bg-white/5 backdrop-blur-xl rounded-[2.5rem] border border-white/10 p-8 md:p-12 shadow-2xl"
      >
        <div className="text-center mb-10">
          <Link href="/" className="inline-flex items-center gap-2 mb-6 group">
            <div className="text-[#00B4D8] text-4xl group-hover:scale-110 transition-transform">
              <RiShip2Fill />
            </div>
            <span className="text-3xl font-bold tracking-tight text-white">marivisai</span>
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2">Welcome back</h1>
          <p className="text-gray-400">Sign in to your FleetVision™ account</p>
        </div>

        <form className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-400 ml-1">Email Address</label>
            <div className="relative">
              <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
              <input 
                type="email" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-white focus:border-[#00B4D8] outline-none transition-all placeholder:text-gray-600" 
                placeholder="name@company.com" 
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center px-1">
              <label className="text-sm font-semibold text-gray-400">Password</label>
              <Link href="#" className="text-xs text-[#00B4D8] hover:underline">Forgot password?</Link>
            </div>
            <div className="relative">
              <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
              <input 
                type="password" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-white focus:border-[#00B4D8] outline-none transition-all placeholder:text-gray-600" 
                placeholder="••••••••" 
              />
            </div>
          </div>

          <button className="w-full py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]" style={{ backgroundColor: ACCENT_COLOR, color: PRIMARY_COLOR }}>
            Sign In <FaArrowRight />
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-white/10 text-center">
          <p className="text-gray-400 text-sm">
            Don't have an account? <Link href="/signup" className="text-[#00B4D8] font-bold hover:underline">Create an account</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
