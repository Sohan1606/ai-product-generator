import { NextRequest, NextResponse } from "next/server";

type GenerateCoverBody = {
  title?: string;
  subtitle?: string;
  primaryColor?: string;
  secondaryColor?: string;
  type?: string;
};

function splitTitle(title: string, maxCharsPerLine = 20): string[] {
  const words = title.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";

  for (const w of words) {
    const next = current ? `${current} ${w}` : w;
    if (next.length <= maxCharsPerLine) {
      current = next;
    } else {
      if (current) lines.push(current);
      current = w;
    }
  }

  if (current) lines.push(current);
  return lines.length ? lines : [title.trim()];
}

function escapeXml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "<")
    .replace(/>/g, ">")
    .replace(/\"/g, '"')
    .replace(/'/g, "&#039;");
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as GenerateCoverBody;

    const title = body?.title?.trim();
    const subtitle = body?.subtitle?.trim() ?? "";
    const primaryColor = body?.primaryColor ?? "#4f46e5";
    const secondaryColor = body?.secondaryColor ?? "#06b6d4";
    const type = body?.type ?? "eBook";

    if (!title) {
      return NextResponse.json(
        { success: false, error: "Missing title" },
        { status: 400 }
      );
    }

    const isEbook = type.toLowerCase() === "ebook";
    const width = isEbook ? 1600 : 1200;
    const height = isEbook ? 2400 : 800;

    const titleLines = splitTitle(title, 20);

    const titleFontSize = isEbook ? 92 : 56;
    const subtitleFontSize = isEbook ? 44 : 26;

    const dividerY = isEbook ? 1325 : 455;
    const topBadgeY = isEbook ? 235 : 140;
    const bottomTextY = isEbook ? 2150 : 700;

    const circle1 = { cx: width * 0.17, cy: height * 0.33, r: isEbook ? 130 : 70 };
    const circle2 = { cx: width * 0.83, cy: height * 0.6, r: isEbook ? 170 : 85 };

    const borderRadius = 42;
    const borderX = 60;
    const borderY = 60;
    const borderW = width - 120;
    const borderH = height - 120;

    const badgeW = isEbook ? 430 : 310;
    const badgeH = isEbook ? 92 : 62;
    const badgeX = width / 2 - badgeW / 2;
    const badgeFontSize = isEbook ? 40 : 28;

    const titleStartY = isEbook ? 1030 : 300;
    const lineGap = isEbook ? 114 : 64;

    const titleTspans = titleLines
      .map((line, i) => {
        const y = titleStartY + i * lineGap;
        return `<tspan x="${width / 2}" y="${y}">${escapeXml(line)}</tspan>`;
      })
      .join("");

    const coverSVG = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${primaryColor}"/>
      <stop offset="100%" stop-color="${secondaryColor}"/>
    </linearGradient>
    <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.2" fill="rgba(255,255,255,0.18)" />
    </pattern>
  </defs>

  <rect width="${width}" height="${height}" fill="url(#bg)"/>
  <rect width="${width}" height="${height}" fill="url(#dots)"/>

  <circle cx="${circle1.cx}" cy="${circle1.cy}" r="${circle1.r}" fill="rgba(255,255,255,0.09)"/>
  <circle cx="${circle2.cx}" cy="${circle2.cy}" r="${circle2.r}" fill="rgba(255,255,255,0.08)"/>

  <rect x="${borderX}" y="${borderY}" width="${borderW}" height="${borderH}" rx="${borderRadius}" ry="${borderRadius}" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="3"/>

  <rect x="${badgeX}" y="${topBadgeY}" width="${badgeW}" height="${badgeH}" rx="18" fill="rgba(255,255,255,0.17)" stroke="rgba(255,255,255,0.28)" stroke-width="2"/>
  <text x="${width / 2}" y="${topBadgeY + badgeH / 2 + badgeFontSize / 3}" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-size="${badgeFontSize}" font-weight="700" letter-spacing="0.5">
    COMPLETE GUIDE
  </text>

  <text x="${width / 2}" y="${titleStartY}" text-anchor="middle" fill="#ffffff" font-family="Georgia, serif" font-size="${titleFontSize}" font-weight="800" line-height="1.1">
    ${titleTspans}
  </text>

  <text x="${width / 2}" y="${dividerY - (isEbook ? 200 : 90)}" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-size="${subtitleFontSize}" font-weight="400" opacity="0.95">
    ${escapeXml(subtitle)}
  </text>

  <line x1="${width * 0.22}" y1="${dividerY}" x2="${width * 0.78}" y2="${dividerY}" stroke="rgba(255,255,255,0.6)" stroke-width="4" stroke-linecap="round"/>

  <text x="${width / 2}" y="${bottomTextY}" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-size="${isEbook ? 46 : 22}" font-weight="600" opacity="0.95">
    AI Generated Digital Product
  </text>
</svg>`;

    const titleHTML = titleLines
      .map((line) => `<div style="line-height:1.1;">${escapeXml(line)}</div>`)
      .join("");

    const coverHTML = `
<div style="
  width:${width}px;
  height:${height}px;
  border-radius:${borderRadius}px;
  background: linear-gradient(135deg, ${primaryColor}, ${secondaryColor});
  position: relative;
  overflow:hidden;
  box-sizing:border-box;
  font-family: Arial, sans-serif;
">
  <div style="position:absolute; inset:0; background-image: radial-gradient(rgba(255,255,255,0.22) 1.2px, transparent 1.2px); background-size:18px 18px;"></div>
  <div style="position:absolute; left:${borderX}px; top:${borderY}px; right:${borderX}px; bottom:${borderY}px; border:3px solid rgba(255,255,255,0.22); border-radius:${borderRadius}px;"></div>

  <div style="position:absolute; top:${topBadgeY}px; left:${badgeX}px; width:${badgeW}px; height:${badgeH}px; background:rgba(255,255,255,0.17); border:2px solid rgba(255,255,255,0.28); border-radius:18px; display:flex; align-items:center; justify-content:center;">
    <div style="color:#fff; font-size:${badgeFontSize}px; font-weight:700; letter-spacing:0.5px; font-family: Arial, sans-serif;">COMPLETE GUIDE</div>
  </div>

  <div style="position:absolute; top:${titleStartY - titleFontSize}px; left:0; right:0; text-align:center; color:#fff; font-family: Georgia, serif; font-weight:800; font-size:${titleFontSize}px;">
    ${titleHTML}
  </div>

  <div style="position:absolute; top:${dividerY - (isEbook ? 200 : 90) - subtitleFontSize / 1.2}px; left:0; right:0; text-align:center; color:#fff; font-family: Arial, sans-serif; font-weight:400; font-size:${subtitleFontSize}px; opacity:0.95;">
    ${escapeXml(subtitle)}
  </div>

  <div style="position:absolute; top:${dividerY - 2}px; left:${width * 0.22}px; width:${width * 0.56}px; height:4px; background:rgba(255,255,255,0.6); border-radius:999px;"></div>

  <div style="position:absolute; bottom:${isEbook ? 150 : 60}px; left:0; right:0; text-align:center; color:#fff; font-family: Arial, sans-serif; font-weight:600; font-size:${isEbook ? 46 : 22}px; opacity:0.95;">
    AI Generated Digital Product
  </div>

  <div style="position:absolute; left:${circle1.cx - circle1.r}px; top:${circle1.cy - circle1.r}px; width:${circle1.r * 2}px; height:${circle1.r * 2}px; border-radius:999px; background:rgba(255,255,255,0.09);"></div>
  <div style="position:absolute; left:${circle2.cx - circle2.r}px; top:${circle2.cy - circle2.r}px; width:${circle2.r * 2}px; height:${circle2.r * 2}px; border-radius:999px; background:rgba(255,255,255,0.08);"></div>
</div>`;

    return NextResponse.json({ success: true, coverSVG, coverHTML });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}

