/* eslint-disable */
// @ts-nocheck
export function generateEbookHTML(bookData: any): string {
  const primary = (bookData.coverDesign && bookData.coverDesign.primaryColor) ? bookData.coverDesign.primaryColor : "#667eea";
  const secondary = (bookData.coverDesign && bookData.coverDesign.secondaryColor) ? bookData.coverDesign.secondaryColor : "#764ba2";

  const styles = [
    "* { margin:0; padding:0; box-sizing:border-box; }",
    "body { font-family: Georgia, serif; color:#2D3748; line-height:1.8; background:#fff; }",
    ".cover-page { width:100%; min-height:100vh; background:linear-gradient(135deg," + primary + " 0%," + secondary + " 100%); display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center; color:white; padding:60px 80px; page-break-after:always; }",
    ".cover-badge { display:inline-block; background:rgba(255,255,255,0.2); padding:8px 24px; border-radius:50px; font-family:Arial,sans-serif; font-size:12px; letter-spacing:2px; text-transform:uppercase; margin-bottom:36px; }",
    ".cover-title { font-size:44px; font-weight:900; line-height:1.2; margin-bottom:18px; }",
    ".cover-subtitle { font-size:18px; font-weight:300; opacity:0.9; margin-bottom:36px; }",
    ".cover-author { font-family:Arial,sans-serif; font-size:14px; opacity:0.8; border-top:1px solid rgba(255,255,255,0.3); padding-top:18px; }",
    ".toc-page { padding:80px; page-break-after:always; }",
    ".toc-title { font-size:28px; font-weight:700; color:" + primary + "; margin-bottom:36px; padding-bottom:14px; border-bottom:3px solid " + primary + "; }",
    ".toc-item { display:flex; align-items:baseline; padding:10px 0; border-bottom:1px dotted #E2E8F0; font-family:Arial,sans-serif; }",
    ".toc-num { color:" + primary + "; font-weight:700; margin-right:14px; font-size:13px; min-width:28px; }",
    ".toc-chapter { flex:1; font-size:15px; color:#2D3748; }",
    ".chapter { padding:60px 80px; page-break-before:always; }",
    ".chapter-header { margin-bottom:36px; padding-bottom:20px; border-bottom:3px solid " + primary + "; }",
    ".chapter-number { font-family:Arial,sans-serif; font-size:13px; font-weight:600; color:" + primary + "; text-transform:uppercase; letter-spacing:3px; margin-bottom:10px; }",
    ".chapter-title { font-size:28px; font-weight:700; color:#1A202C; line-height:1.3; }",
    ".chapter-subtitle { font-size:15px; color:#718096; margin-top:8px; font-style:italic; }",
    ".section { margin:28px 0; }",
    ".section-heading { font-family:Arial,sans-serif; font-size:18px; font-weight:600; color:#2D3748; margin-bottom:14px; padding-left:14px; border-left:4px solid " + primary + "; }",
    ".section-content { font-size:14px; line-height:1.9; color:#4A5568; text-align:justify; }",
    ".section-content p { margin:10px 0; }",
    ".tip-box { background:#E6FFFA; border-left:4px solid #38B2AC; padding:18px 22px; border-radius:0 10px 10px 0; margin:20px 0; }",
    ".tip-title { font-family:Arial,sans-serif; font-weight:700; color:#234E52; margin-bottom:8px; font-size:13px; text-transform:uppercase; }",
    ".example-box { background:#EBF8FF; border:1px solid #BEE3F8; padding:18px 22px; border-radius:10px; margin:20px 0; }",
    ".example-title { font-family:Arial,sans-serif; font-weight:700; color:#2B6CB0; margin-bottom:8px; font-size:13px; }",
    ".keypoint-box { background:#FAF5FF; border-left:4px solid #805AD5; padding:18px 22px; border-radius:0 10px 10px 0; margin:20px 0; }",
    ".keypoint-title { font-family:Arial,sans-serif; font-weight:700; color:#553C9A; margin-bottom:8px; font-size:13px; text-transform:uppercase; }",
    ".exercise-box { background:#FFFAF0; border:2px dashed #ED8936; padding:18px 22px; border-radius:10px; margin:20px 0; }",
    ".exercise-title { font-family:Arial,sans-serif; font-weight:700; color:#C05621; margin-bottom:8px; font-size:13px; }",
    ".quote-block { border-left:4px solid " + primary + "; padding:18px 22px; margin:20px 0; background:#F7FAFC; font-style:italic; color:#4A5568; font-size:16px; }",
    "strong { color:#1A202C; }",
    "em { color:#553C9A; }",
    ".page-footer { text-align:center; padding:36px 0; color:#A0AEC0; font-family:Arial,sans-serif; font-size:11px; border-top:1px solid #E2E8F0; margin-top:50px; }",
  ].join(" ");

  let html = "<!DOCTYPE html><html><head><meta charset='UTF-8'>";
  html += "<style>" + styles + "</style>";
  html += "</head><body>";

  html += "<div class='cover-page'>";
  html += "<div class='cover-badge'>Complete Guide</div>";
  html += "<h1 class='cover-title'>" + bookData.title + "</h1>";
  html += "<p class='cover-subtitle'>" + (bookData.subtitle || "") + "</p>";
  html += "<p class='cover-author'>By " + (bookData.author || "AI Generated") + "</p>";
  html += "</div>";

  html += "<div class='toc-page'>";
  html += "<h2 class='toc-title'>Table of Contents</h2>";

  if (bookData.introduction) {
    html += "<div class='toc-item'><span class='toc-num'>—</span><span class='toc-chapter'>Introduction</span></div>";
  }

  const chapters = bookData.chapters || [];
  for (let i = 0; i < chapters.length; i++) {
    const ch = chapters[i];
    const num = String(i + 1).padStart(2, "0");
    html += "<div class='toc-item'><span class='toc-num'>" + num + "</span><span class='toc-chapter'>" + ch.title + "</span></div>";
  }

  if (bookData.conclusion) {
    html += "<div class='toc-item'><span class='toc-num'>—</span><span class='toc-chapter'>Conclusion</span></div>";
  }

  html += "</div>";

  if (bookData.introduction) {
    html += "<div class='chapter'>";
    html += "<div class='chapter-header'>";
    html += "<div class='chapter-number'>Introduction</div>";
    html += "<h1 class='chapter-title'>" + (bookData.introduction.title || "Introduction") + "</h1>";
    html += "</div>";
    html += "<div class='section-content'>" + formatContent(bookData.introduction.content) + "</div>";
    html += "</div>";
  }

  for (const chapter of chapters) {
    html += "<div class='chapter'>";
    html += "<div class='chapter-header'>";
    html += "<div class='chapter-number'>Chapter " + chapter.number + "</div>";
    html += "<h1 class='chapter-title'>" + chapter.title + "</h1>";
    if (chapter.subtitle) {
      html += "<p class='chapter-subtitle'>" + chapter.subtitle + "</p>";
    }
    html += "</div>";
    for (const section of chapter.sections || []) {
      html += renderSection(section);
    }
    html += "</div>";
  }

  if (bookData.conclusion) {
    html += "<div class='chapter'>";
    html += "<div class='chapter-header'>";
    html += "<div class='chapter-number'>Conclusion</div>";
    html += "<h1 class='chapter-title'>" + (bookData.conclusion.title || "Conclusion") + "</h1>";
    html += "</div>";
    html += "<div class='section-content'>" + formatContent(bookData.conclusion.content) + "</div>";
    html += "</div>";
  }

  if (bookData.bonusSection) {
    html += "<div class='chapter'>";
    html += "<div class='chapter-header'>";
    html += "<div class='chapter-number'>Bonus</div>";
    html += "<h1 class='chapter-title'>" + bookData.bonusSection.title + "</h1>";
    html += "</div>";
    html += "<div class='section-content'>" + formatContent(bookData.bonusSection.content) + "</div>";
    html += "</div>";
  }

  const year = new Date().getFullYear();
  html += "<div class='page-footer'>";
  html += "<p>" + bookData.title + " &copy; " + year + " &mdash; Generated by AI ProductGen</p>";
  html += "</div>";

  html += "</body></html>";

  return html;
}

export function renderSection(section: any): string {
  let html = "<div class='section'>";

  if (section.heading) {
    html += "<h3 class='section-heading'>" + section.heading + "</h3>";
  }

  if (section.type === "tip") {
    html += "<div class='tip-box'><div class='tip-title'>💡 Pro Tip</div><div class='section-content'>" + formatContent(section.content) + "</div></div>";
  } else if (section.type === "example") {
    html += "<div class='example-box'><div class='example-title'>📌 Example</div><div class='section-content'>" + formatContent(section.content) + "</div></div>";
  } else if (section.type === "keypoint") {
    html += "<div class='keypoint-box'><div class='keypoint-title'>🔑 Key Point</div><div class='section-content'>" + formatContent(section.content) + "</div></div>";
  } else if (section.type === "exercise") {
    html += "<div class='exercise-box'><div class='exercise-title'>✏️ Exercise</div><div class='section-content'>" + formatContent(section.content) + "</div></div>";
  } else if (section.type === "quote") {
    html += "<div class='quote-block'>" + section.content + "</div>";
  } else {
    html += "<div class='section-content'>" + formatContent(section.content) + "</div>";
  }

  html += "</div>";
  return html;
}

export function formatContent(content: string): string {
  if (!content) return "";
  let result = content;
  result = result.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
  result = result.replace(/\*(.*?)\*/g, "<em>$1</em>");
  result = result.replace(/\n\n/g, "</p><p>");
  result = "<p>" + result + "</p>";
  return result;
}