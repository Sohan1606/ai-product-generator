"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Layout, BookOpen, ArrowRight, Clock, Folder, Zap } from "lucide-react";

export default function Dashboard() {
  const ideas = [
    {
      label: "Daily Planner Template",
      href: "/generate/notion?topic=Daily Planner Template",
    },
    {
      label: "Student Dashboard",
      href: "/generate/notion?topic=Student Dashboard",
    },
    {
      label: "Finance Tracker",
      href: "/generate/notion?topic=Finance Tracker",
    },
    {
      label: "Habit Tracker System",
      href: "/generate/notion?topic=Habit Tracker System",
    },
    {
      label: "Content Calendar",
      href: "/generate/notion?topic=Content Calendar",
    },
    {
      label: "Digital Marketing Guide",
      href: "/generate/ebook?topic=Digital Marketing Guide",
    },
    {
      label: "Productivity eBook",
      href: "/generate/ebook?topic=Productivity eBook",
    },
    {
      label: "Meal Prep Planner",
      href: "/generate/notion?topic=Meal Prep Planner",
    },
    {
      label: "Freelancer CRM",
      href: "/generate/notion?topic=Freelancer CRM",
    },
    {
      label: "Reading Tracker",
      href: "/generate/notion?topic=Reading Tracker",
    },
    {
      label: "Goal Setting Workbook",
      href: "/generate/ebook?topic=Goal Setting Workbook",
    },
    {
      label: "Social Media Strategy",
      href: "/generate/ebook?topic=Social Media Strategy",
    },
  ];

  const tips = [
    "Price your Notion templates between $9-29 for best conversion rates on Gumroad",
    "Copy the AI-generated description directly into your Gumroad product listing",
    "Create 5-10 products before launching to build a complete digital store",
  ];

  return (
    <div className="min-h-screen bg-[#030712] text-white overflow-x-hidden">
      {/* HEADER */}
      <header className="bg-[#030712]/80 backdrop-blur-2xl border-b border-white/5 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-r from-violet-600 to-blue-500 rounded-xl flex items-center justify-center shadow-lg shadow-violet-500/30">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">AI ProductGen</span>
          </div>
          <div className="flex items-center gap-3">
  <Link href="/history" className="bg-white/5 border border-white/10 hover:bg-white/10 px-4 py-2 rounded-xl text-sm flex items-center gap-2 transition-all duration-200">
    📚 History
  </Link>
  <Link href="/" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm font-medium">
    ← Home
  </Link>
</div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* WELCOME */}
        <div className="relative mb-16">
          <div className="absolute -top-10 left-0 w-64 h-64 bg-violet-600/10 blur-3xl rounded-full pointer-events-none" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative z-10"
          >
            <p className="text-gray-500 text-sm font-medium mb-2 uppercase tracking-wider">
              Welcome Back 👋
            </p>
            <h1 className="text-4xl md:text-5xl font-black mb-3">
              Your Creative
              <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                {" "}Dashboard
              </span>
            </h1>
            <p className="text-gray-400 text-lg mb-6">
              Choose a product type and start generating in seconds
            </p>
            <div className="flex items-center gap-3 flex-wrap">
              <div className="bg-white/5 border border-white/10 rounded-full px-4 py-1.5 text-xs text-gray-400 flex items-center gap-1.5">
                <Zap className="w-3 h-3 text-violet-400" /> 2 Product Types Available
              </div>
              <div className="bg-white/5 border border-white/10 rounded-full px-4 py-1.5 text-xs text-gray-400 flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-blue-400" /> Powered by Groq AI
              </div>
              <div className="bg-white/5 border border-white/10 rounded-full px-4 py-1.5 text-xs text-gray-400">
                100% Free to Use
              </div>
            </div>
          </motion.div>
        </div>

        {/* GENERATOR CARDS */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Link href="/generate/notion">
              <div className="bg-gradient-to-br from-violet-950/60 to-purple-950/40 border border-violet-500/20 rounded-3xl p-10 hover:border-violet-500/60 hover:shadow-2xl hover:shadow-violet-500/15 hover:-translate-y-1 transition-all duration-500 cursor-pointer group relative overflow-hidden">
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-violet-600/10 blur-2xl rounded-full pointer-events-none" />
                <div className="flex items-start justify-between mb-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-violet-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl shadow-violet-500/30 group-hover:scale-110 transition-transform duration-300">
                    <Layout className="w-10 h-10 text-white" />
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-600 group-hover:text-violet-400 group-hover:translate-x-1 transition-all duration-300" />
                </div>
                <h2 className="text-3xl font-black mb-3">Notion Template Generator</h2>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Generate complete Notion templates with databases, pages, and content. Perfect for selling on Gumroad.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {[
                    "Databases",
                    "Pages",
                    "Pre-filled Content",
                  ].map((pill) => (
                    <span
                      key={pill}
                      className="bg-violet-500/10 text-violet-300 border border-violet-500/20 rounded-full px-3 py-1 text-xs font-medium"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" /> ~30 seconds
                  </span>
                  <span className="flex items-center gap-1">
                    <Folder className="w-4 h-4" /> HTML, Markdown, JSON
                  </span>
                </div>
                <div className="mt-6 h-0.5 bg-gradient-to-r from-violet-600 to-blue-500 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Link href="/generate/ebook">
              <div className="bg-gradient-to-br from-blue-950/60 to-cyan-950/40 border border-blue-500/20 rounded-3xl p-10 hover:border-blue-500/60 hover:shadow-2xl hover:shadow-blue-500/15 hover:-translate-y-1 transition-all duration-500 cursor-pointer group relative overflow-hidden">
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-blue-600/10 blur-2xl rounded-full pointer-events-none" />
                <div className="flex items-start justify-between mb-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-500/30 group-hover:scale-110 transition-transform duration-300">
                    <BookOpen className="w-10 h-10 text-white" />
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-600 group-hover:text-blue-400 group-hover:translate-x-1 transition-all duration-300" />
                </div>
                <h2 className="text-3xl font-black mb-3">eBook Generator</h2>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Create complete eBooks with cover design, chapters, and professional formatting. Download as PDF.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {[
                    "Cover Design",
                    "8+ Chapters",
                    "PDF Export",
                  ].map((pill) => (
                    <span
                      key={pill}
                      className="bg-blue-500/10 text-blue-300 border border-blue-500/20 rounded-full px-3 py-1 text-xs font-medium"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" /> ~45 seconds
                  </span>
                  <span className="flex items-center gap-1">
                    <Folder className="w-4 h-4" /> PDF, HTML, SVG Cover
                  </span>
                </div>
                <div className="mt-6 h-0.5 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
            </Link>
          </motion.div>
        </div>

        {/* QUICK IDEAS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-black mb-2">
            💡 Popular Ideas to
            <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent"> Get Started</span>
          </h3>
          <p className="text-gray-500 text-sm mb-6">
            Click any idea to instantly start generating
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {ideas.map((idea, i) => (
              <Link
                key={i}
                href={idea.href}
                className="bg-white/5 border border-white/10 rounded-2xl px-4 py-4 text-sm font-medium text-gray-300 hover:bg-violet-500/10 hover:border-violet-500/30 hover:text-white hover:-translate-y-0.5 transition-all duration-200 text-center"
              >
                {idea.label}
              </Link>
            ))}
          </div>
        </motion.div>

        {/* TIPS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-black mb-4">💰 Selling Tips</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {tips.map((tip, i) => (
              <div
                key={i}
                className="bg-white/5 border border-white/10 rounded-2xl p-5 text-sm text-gray-400 leading-relaxed hover:border-white/20 hover:bg-white/8 transition-all duration-300"
              >
                {tip}
              </div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
}

