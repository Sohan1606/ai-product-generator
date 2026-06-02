"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles, BookOpen, Layout, Zap,
  DollarSign, ArrowRight, CheckCircle2,
  Rocket, Star, Download, Users, TrendingUp
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#030712] text-white overflow-x-hidden">

      {/* ANIMATED BACKGROUND GRID */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(139,92,246,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.03) 1px, transparent 1px)`,
          backgroundSize: "60px 60px"
        }} />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-violet-600/10 blur-[120px] rounded-full" />
        <div className="absolute top-96 right-0 w-[400px] h-[400px] bg-blue-600/10 blur-[100px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-600/8 blur-[100px] rounded-full" />
      </div>

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50">
        <div className="mx-auto max-w-7xl px-6 py-4">
          <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl px-6 py-3 flex items-center justify-between shadow-2xl shadow-black/20">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-blue-500 rounded-xl blur-sm opacity-70" />
                <div className="relative w-9 h-9 bg-gradient-to-r from-violet-600 to-blue-500 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
              </div>
              <span className="text-lg font-black tracking-tight">AI ProductGen</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <Link href="#features" className="text-gray-400 hover:text-white transition-all duration-200 text-sm font-medium relative group">
                Features
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-to-r from-violet-500 to-blue-500 group-hover:w-full transition-all duration-300" />
              </Link>
              <Link href="#how" className="text-gray-400 hover:text-white transition-all duration-200 text-sm font-medium relative group">
                How It Works
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-to-r from-violet-500 to-blue-500 group-hover:w-full transition-all duration-300" />
              </Link>
              <Link href="#testimonials" className="text-gray-400 hover:text-white transition-all duration-200 text-sm font-medium relative group">
                Reviews
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-to-r from-violet-500 to-blue-500 group-hover:w-full transition-all duration-300" />
              </Link>
            </div>
            <Link
              href="/dashboard"
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-blue-500 rounded-xl blur-sm opacity-70 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative bg-gradient-to-r from-violet-600 to-blue-500 px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 group-hover:scale-105 transition-transform duration-300">
                Get Started Free <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative pt-44 pb-32 px-6 z-10">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="text-center"
          >
            {/* BADGE */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 mb-8"
            >
              <div className="bg-gradient-to-r from-violet-500/20 to-blue-500/20 border border-violet-500/30 rounded-full px-5 py-2.5 flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-sm font-medium text-gray-300">AI is ready to create your digital products</span>
                <Sparkles className="w-4 h-4 text-violet-400" />
              </div>
            </motion.div>

            {/* MAIN HEADING */}
            <h1 className="text-6xl md:text-8xl font-black leading-[1.05] tracking-tight mb-8">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="block text-white"
              >
                Generate & Sell
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="block relative"
              >
                <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-blue-400 bg-clip-text text-transparent">
                  Digital Products
                </span>
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="block text-white"
              >
                With AI Magic ✨
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed"
            >
              Type any topic → AI creates a complete{" "}
              <span className="text-violet-400 font-semibold">Notion template</span> or{" "}
              <span className="text-blue-400 font-semibold">professional eBook</span>{" "}
              in 30 seconds. Download and sell instantly on Gumroad.
            </motion.p>

            {/* CTA BUTTONS */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
            >
              <Link href="/dashboard" className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-blue-500 to-cyan-400 rounded-2xl blur-lg opacity-60 group-hover:opacity-90 transition-all duration-300 scale-105" />
                <div className="relative bg-gradient-to-r from-violet-600 via-blue-500 to-cyan-400 px-10 py-5 rounded-2xl font-black text-xl flex items-center gap-3 group-hover:scale-105 transition-all duration-300 shadow-2xl">
                  <Zap className="w-6 h-6" />
                  Start Creating for Free
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
              <Link
                href="#features"
                className="flex items-center gap-2 text-gray-400 hover:text-white px-8 py-5 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all duration-300 font-semibold text-lg"
              >
                See Examples <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>

            {/* STATS ROW */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="grid grid-cols-3 gap-6 max-w-2xl mx-auto mb-20"
            >
              {[
                { icon: <Users className="w-5 h-5" />, value: "10,000+", label: "Products Created", color: "text-violet-400" },
                { icon: <Zap className="w-5 h-5" />, value: "< 30sec", label: "Generation Time", color: "text-blue-400" },
                { icon: <TrendingUp className="w-5 h-5" />, value: "$0", label: "To Get Started", color: "text-cyan-400" },
              ].map((stat, i) => (
                <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-white/20 transition-all duration-300">
                  <div className={`${stat.color} flex justify-center mb-2`}>{stat.icon}</div>
                  <div className={`text-3xl font-black ${stat.color} mb-1`}>{stat.value}</div>
                  <div className="text-gray-500 text-xs font-medium">{stat.label}</div>
                </div>
              ))}
            </motion.div>

            {/* PRODUCT PREVIEW CARDS */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto"
            >
              <Link href="/generate/notion">
                <div className="group bg-gradient-to-br from-violet-950/80 to-purple-950/60 border border-violet-500/30 rounded-3xl p-6 text-left hover:border-violet-400/60 hover:shadow-2xl hover:shadow-violet-500/20 hover:-translate-y-2 transition-all duration-500 cursor-pointer">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-violet-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-violet-500/30 group-hover:scale-110 transition-transform duration-300">
                      <Layout className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-white">Notion Templates</div>
                      <div className="text-violet-400 text-xs font-medium">Sell for $15-29 each</div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-600 group-hover:text-violet-400 group-hover:translate-x-1 ml-auto transition-all duration-300" />
                  </div>
                  <div className="space-y-2">
                    {["Daily Planners", "Habit Trackers", "Finance Dashboards", "Business Workspaces"].map((item) => (
                      <div key={item} className="flex items-center gap-2 text-sm text-gray-400">
                        <div className="w-1.5 h-1.5 bg-violet-500 rounded-full" />
                        {item}
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 h-0.5 bg-gradient-to-r from-violet-600 to-purple-500 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                </div>
              </Link>

              <Link href="/generate/ebook">
                <div className="group bg-gradient-to-br from-blue-950/80 to-cyan-950/60 border border-blue-500/30 rounded-3xl p-6 text-left hover:border-blue-400/60 hover:shadow-2xl hover:shadow-blue-500/20 hover:-translate-y-2 transition-all duration-500 cursor-pointer">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform duration-300">
                      <BookOpen className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-white">eBook Generator</div>
                      <div className="text-blue-400 text-xs font-medium">Sell for $9-19 each</div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-600 group-hover:text-blue-400 group-hover:translate-x-1 ml-auto transition-all duration-300" />
                  </div>
                  <div className="space-y-2">
                    {["Professional Cover", "8-12 Chapters", "PDF Export Ready", "Gumroad Description"].map((item) => (
                      <div key={item} className="flex items-center gap-2 text-sm text-gray-400">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                        {item}
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 h-0.5 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                </div>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="relative py-32 px-6 z-10" id="features">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-gray-400 mb-6">
              <Download className="w-4 h-4 text-violet-400" />
              Everything included in one platform
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-6">
              Two Products.
              <br />
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-blue-400 bg-clip-text text-transparent">
                Infinite Possibilities.
              </span>
            </h2>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto">
              Our AI creates premium quality digital products that customers love and that sell consistently
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* NOTION CARD */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 to-purple-600/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative bg-gradient-to-br from-[#0f0a1e] to-[#0a0a1a] border border-violet-500/20 rounded-3xl p-10 hover:border-violet-500/50 transition-all duration-500 overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-violet-600/5 blur-3xl rounded-full" />

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-8">
                    <div>
                      <div className="w-16 h-16 bg-gradient-to-br from-violet-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl shadow-violet-500/30 mb-4 group-hover:scale-110 transition-transform duration-300">
                        <Layout className="w-8 h-8 text-white" />
                      </div>
                      <div className="bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-bold px-3 py-1.5 rounded-full inline-block">
                        NOTION TEMPLATES
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-black text-violet-400">$15</div>
                      <div className="text-gray-600 text-xs">avg. sale price</div>
                    </div>
                  </div>

                  <h3 className="text-3xl font-black mb-4 text-white">
                    Professional Notion Templates
                  </h3>
                  <p className="text-gray-400 mb-8 leading-relaxed text-base">
                    Generate complete Notion workspaces with multiple pages, databases,
                    formulas, and sample data. Ready to duplicate and sell immediately.
                  </p>

                  <div className="grid grid-cols-2 gap-3 mb-8">
                    {[
                      "📅 Daily Planners",
                      "💰 Finance Trackers",
                      "📚 Student Dashboards",
                      "🎯 Habit Systems",
                      "📊 Business CRMs",
                      "📝 Content Calendars",
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 bg-white/5 border border-white/8 rounded-xl px-3 py-2.5 text-sm text-gray-300">
                        {item}
                      </div>
                    ))}
                  </div>

                  <Link href="/generate/notion" className="group/btn flex items-center justify-between bg-gradient-to-r from-violet-600/20 to-purple-600/20 border border-violet-500/30 hover:border-violet-500/60 hover:from-violet-600/30 hover:to-purple-600/30 rounded-2xl px-6 py-4 transition-all duration-300">
                    <span className="font-bold text-violet-300">Generate Notion Template</span>
                    <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center group-hover/btn:translate-x-1 transition-transform duration-300">
                      <ArrowRight className="w-4 h-4 text-white" />
                    </div>
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* EBOOK CARD */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-cyan-600/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative bg-gradient-to-br from-[#0a0f1e] to-[#0a0a1a] border border-blue-500/20 rounded-3xl p-10 hover:border-blue-500/50 transition-all duration-500 overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 blur-3xl rounded-full" />

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-8">
                    <div>
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-500/30 mb-4 group-hover:scale-110 transition-transform duration-300">
                        <BookOpen className="w-8 h-8 text-white" />
                      </div>
                      <div className="bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-bold px-3 py-1.5 rounded-full inline-block">
                        EBOOK GENERATOR
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-black text-blue-400">$12</div>
                      <div className="text-gray-600 text-xs">avg. sale price</div>
                    </div>
                  </div>

                  <h3 className="text-3xl font-black mb-4 text-white">
                    Stunning eBooks with AI
                  </h3>
                  <p className="text-gray-400 mb-8 leading-relaxed text-base">
                    Create complete eBooks with beautiful cover design, table of contents,
                    8-12 detailed chapters, and professional PDF formatting.
                  </p>

                  <div className="grid grid-cols-2 gap-3 mb-8">
                    {[
                      "🎨 Cover Design",
                      "📖 8-12 Chapters",
                      "📑 Table of Contents",
                      "💡 Tips & Examples",
                      "📥 PDF Export",
                      "🏷️ Gumroad Ready",
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 bg-white/5 border border-white/8 rounded-xl px-3 py-2.5 text-sm text-gray-300">
                        {item}
                      </div>
                    ))}
                  </div>

                  <Link href="/generate/ebook" className="group/btn flex items-center justify-between bg-gradient-to-r from-blue-600/20 to-cyan-600/20 border border-blue-500/30 hover:border-blue-500/60 hover:from-blue-600/30 hover:to-cyan-600/30 rounded-2xl px-6 py-4 transition-all duration-300">
                    <span className="font-bold text-blue-300">Generate eBook</span>
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center group-hover/btn:translate-x-1 transition-transform duration-300">
                      <ArrowRight className="w-4 h-4 text-white" />
                    </div>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="relative py-32 px-6 z-10" id="how">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-black mb-6">
              From Idea to
              <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent"> Sale</span>
              <br />
              in 3 Steps
            </h2>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/50 via-blue-500/50 to-transparent hidden md:block" />

            <div className="space-y-16">
              {[
                {
                  step: "01",
                  icon: <Sparkles className="w-7 h-7" />,
                  title: "Enter Your Topic",
                  desc: "Simply type what you want to create. Be as specific or general as you like. Examples: 'Fitness habit tracker for busy moms' or 'Guide to passive income for beginners'",
                  color: "from-violet-600 to-purple-600",
                  shadow: "shadow-violet-500/30",
                  side: "left",
                },
                {
                  step: "02",
                  icon: <Zap className="w-7 h-7" />,
                  title: "AI Builds Everything",
                  desc: "Our Groq-powered AI instantly creates a complete professional product. Full pages, databases, chapters, cover design, sample content — everything done for you.",
                  color: "from-blue-600 to-cyan-500",
                  shadow: "shadow-blue-500/30",
                  side: "right",
                },
                {
                  step: "03",
                  icon: <DollarSign className="w-7 h-7" />,
                  title: "Download and Start Selling",
                  desc: "Download your product in multiple formats. Copy the AI-generated Gumroad description. Upload and start making money. It really is that simple.",
                  color: "from-emerald-600 to-teal-500",
                  shadow: "shadow-emerald-500/30",
                  side: "left",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: item.side === "left" ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className={`flex items-center gap-8 ${item.side === "right" ? "md:flex-row-reverse" : ""}`}
                >
                  <div className="flex-1 bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-white/20 hover:bg-white/8 transition-all duration-300">
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`w-14 h-14 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center text-white shadow-xl ${item.shadow}`}>
                        {item.icon}
                      </div>
                      <span className="text-6xl font-black text-white/5">{item.step}</span>
                    </div>
                    <h3 className="text-2xl font-black mb-3">{item.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="relative py-32 px-6 z-10" id="testimonials">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              Creators Are
              <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent"> Loving It</span>
            </h2>
            <p className="text-gray-400 text-lg">Real results from real creators</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote: "I generated 15 Notion templates in one afternoon and made $340 on Gumroad the same week. This tool is absolutely insane.",
                name: "Sarah K.",
                role: "Digital Creator",
                earned: "$340 first week",
                color: "from-violet-500/10 to-purple-500/10",
                border: "border-violet-500/20",
              },
              {
                quote: "The eBooks look SO professional. Zero refund requests since I started using this. My customers genuinely love the quality.",
                name: "Marcus T.",
                role: "Online Educator",
                earned: "$1,800/month",
                color: "from-blue-500/10 to-cyan-500/10",
                border: "border-blue-500/20",
              },
              {
                quote: "I went from zero digital products to $1,200 per month in just 6 weeks. The AI descriptions make selling effortless.",
                name: "Priya M.",
                role: "Content Creator",
                earned: "$1,200/month",
                color: "from-emerald-500/10 to-teal-500/10",
                border: "border-emerald-500/20",
              },
            ].map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`bg-gradient-to-br ${t.color} border ${t.border} rounded-3xl p-8 hover:scale-105 transition-all duration-300`}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-200 leading-relaxed mb-6 text-base italic">
                  "{t.quote}"
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-bold text-white">{t.name}</div>
                    <div className="text-gray-500 text-sm">{t.role}</div>
                  </div>
                  <div className="bg-green-500/20 border border-green-500/30 text-green-400 text-xs font-bold px-3 py-1.5 rounded-full">
                    {t.earned}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative py-32 px-6 z-10">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600/30 via-blue-600/20 to-cyan-600/30 rounded-3xl blur-xl" />
            <div className="relative bg-gradient-to-br from-violet-950/90 via-[#0a0a1a]/90 to-blue-950/90 border border-white/10 rounded-3xl p-16 text-center overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />
              <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-64 h-64 bg-violet-600/20 blur-3xl rounded-full" />

              <div className="relative z-10">
                <div className="w-20 h-20 bg-gradient-to-br from-violet-600 to-blue-500 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-violet-500/40">
                  <Rocket className="w-10 h-10 text-white" />
                </div>

                <h2 className="text-5xl md:text-6xl font-black mb-6">
                  Your First Product
                  <br />
                  <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                    is 30 Seconds Away
                  </span>
                </h2>

                <p className="text-gray-400 text-xl mb-10 max-w-xl mx-auto leading-relaxed">
                  Join thousands of creators who are building passive income streams with AI-generated digital products.
                </p>

                <Link href="/dashboard" className="group relative inline-flex">
                  <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-blue-500 to-cyan-400 rounded-2xl blur-lg opacity-70 group-hover:opacity-100 transition-opacity duration-300 scale-110" />
                  <div className="relative bg-gradient-to-r from-violet-600 via-blue-500 to-cyan-400 px-12 py-5 rounded-2xl font-black text-xl flex items-center gap-3 group-hover:scale-105 transition-transform duration-300">
                    <Zap className="w-6 h-6" />
                    Launch Dashboard Now
                    <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>

                <div className="flex items-center justify-center gap-6 mt-8 text-sm text-gray-600">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    100% Free to start
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    No credit card needed
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    Instant download
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/5 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-r from-violet-600 to-blue-500 rounded-xl flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-black text-lg">AI ProductGen</span>
          </div>
          <p className="text-gray-600 text-sm">© {new Date().getFullYear()} AI ProductGen. All rights reserved.</p>
          <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-full text-xs text-gray-500 font-medium">
            ⚡ Powered by Groq AI
          </div>
        </div>
      </footer>
    </div>
  );
}