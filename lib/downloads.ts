/* eslint-disable */
// @ts-nocheck
import JSZip from "jszip";
import confetti from "canvas-confetti";

export function downloadFile(content: string, filename: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export async function downloadAsZip(files: { name: string; content: string }[], zipName: string) {
  const zip = new JSZip();
  
  for (const file of files) {
    zip.file(file.name, file.content);
  }
  
  const blob = await zip.generateAsync({ type: "blob" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = zipName + ".zip";
  a.click();
  URL.revokeObjectURL(url);
}

export function triggerConfetti() {
  const duration = 2000;
  const end = Date.now() + duration;

  const colors = ["#8b5cf6", "#3b82f6", "#06b6d4", "#10b981", "#f59e0b"];

  (function frame() {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: colors,
    });
    confetti({
      particleCount: 3,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: colors,
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}

// LOCAL STORAGE - Save History

export interface HistoryItem {
  id: string;
  type: "notion" | "ebook";
  title: string;
  topic: string;
  createdAt: string;
  data: any;
  html: string;
  markdown?: string;
}

export function saveToHistory(item: Omit<HistoryItem, "id" | "createdAt">) {
  if (typeof window === "undefined") return;
  
  const history = getHistory();
  const newItem: HistoryItem = {
    ...item,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  
  history.unshift(newItem);
  
  // Keep only last 20 items
  const limited = history.slice(0, 20);
  
  localStorage.setItem("ai-productgen-history", JSON.stringify(limited));
  
  // Update stats
  updateStats(item.type);
}

export function getHistory(): HistoryItem[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem("ai-productgen-history");
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function deleteFromHistory(id: string) {
  if (typeof window === "undefined") return;
  const history = getHistory();
  const filtered = history.filter((h) => h.id !== id);
  localStorage.setItem("ai-productgen-history", JSON.stringify(filtered));
}

export function clearHistory() {
  if (typeof window === "undefined") return;
  localStorage.removeItem("ai-productgen-history");
}

// STATS

export interface Stats {
  totalGenerated: number;
  notionCount: number;
  ebookCount: number;
  timeSaved: number;
  estimatedRevenue: number;
}

export function getStats(): Stats {
  if (typeof window === "undefined") {
    return { totalGenerated: 0, notionCount: 0, ebookCount: 0, timeSaved: 0, estimatedRevenue: 0 };
  }
  try {
    const data = localStorage.getItem("ai-productgen-stats");
    return data ? JSON.parse(data) : { totalGenerated: 0, notionCount: 0, ebookCount: 0, timeSaved: 0, estimatedRevenue: 0 };
  } catch {
    return { totalGenerated: 0, notionCount: 0, ebookCount: 0, timeSaved: 0, estimatedRevenue: 0 };
  }
}

export function updateStats(type: "notion" | "ebook") {
  if (typeof window === "undefined") return;
  const stats = getStats();
  
  stats.totalGenerated += 1;
  if (type === "notion") {
    stats.notionCount += 1;
    stats.timeSaved += 4; // hours
    stats.estimatedRevenue += 19;
  } else {
    stats.ebookCount += 1;
    stats.timeSaved += 8;
    stats.estimatedRevenue += 12;
  }
  
  localStorage.setItem("ai-productgen-stats", JSON.stringify(stats));
}