/* eslint-disable */
// @ts-nocheck
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Trash2, Download, History as HistoryIcon, Sparkles, Layout, BookOpen, Calendar, Clock, TrendingUp, DollarSign, Package } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import { getHistory, deleteFromHistory, clearHistory, getStats, downloadFile } from "@/lib/downloads";

export default function HistoryPage() {
  const [history, setHistory] = useState<any[]>([]);
  const [stats, setStats] = useState<any>({ totalGenerated: 0, notionCount: 0, ebookCount: 0, timeSaved: 0, estimatedRevenue: 0 });
  const [filter, setFilter] = useState<"all" | "notion" | "ebook">("all");

  useEffect(() => {
    loadData();
  }, []);

  function loadData() {
    setHistory(getHistory());
    setStats(getStats());
  }

  function handleDelete(id: string) {
    deleteFromHistory(id);
    loadData();
    toast.success("Item deleted");
  }

  function handleClearAll() {
    if (!confirm("Are you sure you want to delete ALL history? This cannot be undone.")) return;
    clearHistory();
    loadData();
    toast.success("History cleared");
  }

  function handleDownload(item: any) {
    downloadFile(item.html, item.title + ".html", "text/html");
    toast.success("Downloaded!");
  }

  const filtered = filter === "all" ? history : history.filter((h) => h.type === filter);

  return (
    <div className="min-h-screen bg-[#030712] text-white">
      <Toaster position="top-right" toastOptions={{ style: { background: "#1a1a2e", color: "#fff", border: "1px solid rgba(255,255,255,0.1)" } }} />

      <header className="bg-[#030712]/80 backdrop-blur-2xl border-b border-white/5 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-4">
          <Link href="/dashboard" className="w-9 h-9 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center hover:bg-white/10 transition-all duration-200">
            <ArrowLeft className="w-4 h-4 text-gray-400" />
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-violet-600 to-blue-500 rounded-lg flex items-center justify-center shadow-lg shadow-violet-500/30">
              <HistoryIcon className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg">Your History & Stats</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* STATS DASHBOARD */}
        <div className="mb-12">
          <h2 className="text-3xl font-black mb-6">📊 Your Stats</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-violet-950/60 to-purple-950/40 border border-violet-500/20 rounded-3xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-5 h-5 text-violet-400" />
                <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Total Created</span>
              </div>
              <div className="text-4xl font-black text-violet-400">{stats.totalGenerated}</div>
              <div className="text-xs text-gray-500 mt-1">products generated</div>
            </div>

            <div className="bg-gradient-to-br from-blue-950/60 to-cyan-950/40 border border-blue-500/20 rounded-3xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <Layout className="w-5 h-5 text-blue-400" />
                <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Notion + eBooks</span>
              </div>
              <div className="text-4xl font-black text-blue-400">{stats.notionCount}<span className="text-gray-600 mx-2">+</span>{stats.ebookCount}</div>
              <div className="text-xs text-gray-500 mt-1">templates + eBooks</div>
            </div>

            <div className="bg-gradient-to-br from-emerald-950/60 to-teal-950/40 border border-emerald-500/20 rounded-3xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <Clock className="w-5 h-5 text-emerald-400" />
                <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Time Saved</span>
              </div>
              <div className="text-4xl font-black text-emerald-400">{stats.timeSaved}h</div>
              <div className="text-xs text-gray-500 mt-1">hours of manual work</div>
            </div>

            <div className="bg-gradient-to-br from-yellow-950/60 to-orange-950/40 border border-yellow-500/20 rounded-3xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <DollarSign className="w-5 h-5 text-yellow-400" />
                <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Revenue Potential</span>
              </div>
              <div className="text-4xl font-black text-yellow-400">${stats.estimatedRevenue}</div>
              <div className="text-xs text-gray-500 mt-1">if you sell all products</div>
            </div>
          </div>
        </div>

        {/* HISTORY HEADER */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-black mb-1">📚 Your Library</h2>
            <p className="text-gray-500 text-sm">{history.length} products saved locally</p>
          </div>
          {history.length > 0 && (
            <button onClick={handleClearAll} className="bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 px-4 py-2 rounded-xl text-sm flex items-center gap-2 transition-all duration-200">
              <Trash2 className="w-4 h-4" /> Clear All
            </button>
          )}
        </div>

        {/* FILTER TABS */}
        {history.length > 0 && (
          <div className="flex gap-2 mb-6">
            {[
              { key: "all", label: "All", count: history.length },
              { key: "notion", label: "Notion", count: history.filter((h) => h.type === "notion").length },
              { key: "ebook", label: "eBooks", count: history.filter((h) => h.type === "ebook").length },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key as any)}
                className={"px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 " + (filter === tab.key ? "bg-violet-500/20 border border-violet-500/30 text-violet-300" : "bg-white/5 border border-white/10 text-gray-400 hover:bg-white/10")}
              >
                {tab.label} <span className="text-gray-500 ml-1">({tab.count})</span>
              </button>
            ))}
          </div>
        )}

        {/* HISTORY GRID */}
        {filtered.length === 0 ? (
          <div className="bg-gray-900/40 border border-dashed border-white/10 rounded-3xl min-h-96 flex flex-col items-center justify-center text-center p-12">
            <div className="w-24 h-24 bg-gradient-to-br from-violet-600/20 to-blue-600/20 rounded-3xl flex items-center justify-center mb-6 border border-violet-500/20">
              <HistoryIcon className="w-12 h-12 text-gray-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-500 mb-2">No History Yet</h3>
            <p className="text-gray-600 text-sm max-w-md mb-6">Start generating products and they will appear here. All data is saved locally in your browser.</p>
            <div className="flex gap-3">
              <Link href="/generate/notion" className="bg-gradient-to-r from-violet-600 to-purple-600 px-5 py-2.5 rounded-xl text-sm font-semibold hover:scale-105 transition-transform">
                Create Notion Template
              </Link>
              <Link href="/generate/ebook" className="bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2.5 rounded-xl text-sm font-semibold hover:scale-105 transition-transform">
                Create eBook
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((item) => (
              <div
                key={item.id}
                className={"group rounded-2xl p-6 border transition-all duration-300 hover:scale-105 " + (item.type === "notion" ? "bg-gradient-to-br from-violet-950/60 to-purple-950/40 border-violet-500/20 hover:border-violet-500/50" : "bg-gradient-to-br from-blue-950/60 to-cyan-950/40 border-blue-500/20 hover:border-blue-500/50")}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={"w-12 h-12 rounded-xl flex items-center justify-center shadow-lg " + (item.type === "notion" ? "bg-gradient-to-br from-violet-600 to-purple-600 shadow-violet-500/30" : "bg-gradient-to-br from-blue-600 to-cyan-500 shadow-blue-500/30")}>
                    {item.type === "notion" ? <Layout className="w-6 h-6 text-white" /> : <BookOpen className="w-6 h-6 text-white" />}
                  </div>
                  <button onClick={() => handleDelete(item.id)} className="opacity-0 group-hover:opacity-100 bg-red-500/10 hover:bg-red-500/20 text-red-400 p-2 rounded-lg transition-all duration-200">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <h3 className="font-bold text-lg mb-2 line-clamp-2">{item.title}</h3>
                <p className="text-gray-500 text-xs mb-4 line-clamp-1">Topic: {item.topic}</p>

                <div className="flex items-center gap-2 text-xs text-gray-600 mb-4">
                  <Calendar className="w-3 h-3" />
                  {new Date(item.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                </div>

                <button onClick={() => handleDownload(item)} className={"w-full py-2 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-200 " + (item.type === "notion" ? "bg-violet-500/20 border border-violet-500/30 text-violet-300 hover:bg-violet-500/30" : "bg-blue-500/20 border border-blue-500/30 text-blue-300 hover:bg-blue-500/30")}>
                  <Download className="w-4 h-4" /> Download HTML
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}