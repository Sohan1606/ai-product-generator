"use client";

import Link from "next/link";
import { Home, Sparkles, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#030712] text-white flex items-center justify-center p-6">
      <div className="text-center max-w-md">
        <div className="text-9xl font-black bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent mb-4">
          404
        </div>
        <h1 className="text-3xl font-black mb-3">Page Not Found</h1>
        <p className="text-gray-400 mb-8">The page you are looking for does not exist. Maybe try one of these instead?</p>
        <div className="flex gap-3 justify-center flex-wrap">
          <Link href="/" className="bg-gradient-to-r from-violet-600 to-blue-500 px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:scale-105 transition-all duration-300 shadow-lg shadow-violet-500/30">
            <Home className="w-4 h-4" /> Home
          </Link>
          <Link href="/dashboard" className="bg-white/10 border border-white/20 px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:bg-white/15 transition-all duration-200">
            <Sparkles className="w-4 h-4" /> Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}