/* eslint-disable */
// @ts-nocheck

function safeString(val: any): string {
  if (val === null || val === undefined) return "";
  if (typeof val === "string") return val;
  if (typeof val === "number" || typeof val === "boolean") return String(val);
  if (typeof val === "object") {
    if (val.name) return val.name;
    if (val.title) return val.title;
    if (val.value) return val.value;
    if (val.text) return val.text;
    return "";
  }
  return String(val);
}

function safeOptions(options: any): string[] {
  if (!options || !Array.isArray(options)) return [];
  return options.map((opt: any) => safeString(opt)).filter(Boolean);
}

function renderBlock(block: any): string {
  const content = safeString(block.content);
  const icon = safeString(block.icon) || "💡";
  const color = safeString(block.color) || "blue";

  if (block.type === "heading_1") return "<h1>" + content + "</h1>";
  if (block.type === "heading_2") return "<h2>" + content + "</h2>";
  if (block.type === "heading_3") return "<h3>" + content + "</h3>";
  if (block.type === "paragraph") return "<p>" + content + "</p>";
  if (block.type === "callout") return "<div class='callout " + color + "'><span>" + icon + "</span><div>" + content + "</div></div>";
  if (block.type === "divider") return "<hr class='divider'>";
  if (block.type === "bulleted_list") return "<ul><li>" + content + "</li></ul>";
  if (block.type === "numbered_list") return "<ol><li>" + content + "</li></ol>";
  if (block.type === "quote") return "<blockquote>" + content + "</blockquote>";
  if (block.type === "toggle") return "<div class='toggle'><strong>▶ " + content + "</strong></div>";
  return content ? "<p>" + content + "</p>" : "";
}

export function generateNotionMarkdown(templateData: any): string {
  let markdown = "";
  const title = safeString(templateData.title) || "Untitled Template";
  const description = safeString(templateData.description) || "";
  const icon = safeString(templateData.icon) || "📋";

  markdown += "# " + icon + " " + title + "\n\n";
  if (description) markdown += "> " + description + "\n\n";
  markdown += "---\n\n";

  for (const page of templateData.pages || []) {
    const pageIcon = safeString(page.icon) || "📄";
    const pageTitle = safeString(page.title) || "Untitled Page";
    markdown += "## " + pageIcon + " " + pageTitle + "\n\n";

    for (const block of page.blocks || []) {
      const content = safeString(block.content);
      const blockIcon = safeString(block.icon) || "💡";

      if (block.type === "heading_1") markdown += "### " + content + "\n\n";
      else if (block.type === "heading_2") markdown += "#### " + content + "\n\n";
      else if (block.type === "heading_3") markdown += "##### " + content + "\n\n";
      else if (block.type === "paragraph") markdown += content + "\n\n";
      else if (block.type === "callout") markdown += "> " + blockIcon + " **" + content + "**\n\n";
      else if (block.type === "bulleted_list") markdown += "- " + content + "\n";
      else if (block.type === "numbered_list") markdown += "1. " + content + "\n";
      else if (block.type === "quote") markdown += "> *" + content + "*\n\n";
      else if (block.type === "divider") markdown += "---\n\n";
      else if (content) markdown += content + "\n\n";
    }
    markdown += "\n";
  }

  for (const db of templateData.databases || []) {
    const dbIcon = safeString(db.icon) || "📊";
    const dbTitle = safeString(db.title) || "Database";
    const dbDescription = safeString(db.description) || "";

    markdown += "## " + dbIcon + " " + dbTitle + "\n\n";
    if (dbDescription) markdown += "*" + dbDescription + "*\n\n";

    markdown += "### Properties\n\n";
    markdown += "| Property | Type | Options |\n";
    markdown += "|----------|------|----------|\n";

    for (const prop of db.properties || []) {
      const propName = safeString(prop.name) || "Unnamed";
      const propType = safeString(prop.type) || "text";
      const options = safeOptions(prop.options).join(", ") || "—";
      markdown += "| " + propName + " | " + propType + " | " + options + " |\n";
    }
    markdown += "\n";

    if (db.sampleRows && db.sampleRows.length > 0) {
      markdown += "### Sample Data\n\n";
      const headers = (db.properties || []).map((p: any) => safeString(p.name));
      markdown += "| " + headers.join(" | ") + " |\n";
      markdown += "|" + headers.map(() => "---").join("|") + "|\n";

      for (const row of db.sampleRows) {
        const values = headers.map((h: string) => {
          const val = row.values?.[h];
          if (typeof val === "boolean") return val ? "✓" : "✗";
          return safeString(val) || "—";
        });
        markdown += "| " + values.join(" | ") + " |\n";
      }
      markdown += "\n";
    }
  }

  return markdown;
}

export function generateNotionHTML(templateData: any): string {
  const styles = "* { margin:0; padding:0; box-sizing:border-box; } body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; color:#37352F; line-height:1.6; max-width:900px; margin:0 auto; padding:40px 60px; background:#fff; } .cover { background:linear-gradient(135deg,#667eea 0%,#764ba2 100%); color:white; padding:60px; border-radius:16px; margin-bottom:40px; text-align:center; box-shadow:0 10px 40px rgba(0,0,0,0.1); } .cover h1 { font-size:36px; font-weight:800; margin-bottom:12px; } .cover p { font-size:17px; opacity:0.95; } .cover .emoji { font-size:64px; margin-bottom:20px; display:block; } h1 { font-size:28px; font-weight:700; margin:32px 0 16px; } h2 { font-size:22px; font-weight:700; margin:28px 0 12px; color:#1a1a1a; } h3 { font-size:18px; font-weight:600; margin:24px 0 10px; } p { margin:10px 0; font-size:15px; color:#37352F; } .callout { background:#F1F1EF; border-radius:10px; padding:16px 20px; margin:16px 0; display:flex; gap:12px; border-left:4px solid #d0d0d0; } .callout.blue { background:#E7F3FE; border-left-color:#4a90e2; } .callout.green { background:#E6F6E6; border-left-color:#52c41a; } .callout.yellow { background:#FFF8E1; border-left-color:#faad14; } .callout.purple { background:#F3E8FF; border-left-color:#9254de; } .callout span:first-child { font-size:20px; } .divider { border:none; border-top:1px solid #E5E5E5; margin:24px 0; } ul, ol { padding-left:24px; margin:12px 0; } li { margin:6px 0; font-size:15px; } blockquote { border-left:4px solid #6366f1; padding:12px 20px; margin:16px 0; color:#4a4a4a; font-style:italic; background:#fafafa; border-radius:0 8px 8px 0; } .toggle { border:1px solid #E5E5E5; border-radius:10px; padding:12px 16px; margin:10px 0; background:#fafafa; } .section { margin:32px 0; padding:28px; background:#FAFAFA; border-radius:14px; border:1px solid #f0f0f0; } table { width:100%; border-collapse:collapse; font-size:14px; margin:16px 0; background:white; border-radius:8px; overflow:hidden; box-shadow:0 1px 3px rgba(0,0,0,0.05); } th { background:#F7F6F3; padding:12px 14px; text-align:left; font-weight:600; border-bottom:2px solid #E5E5E5; } td { padding:10px 14px; border-bottom:1px solid #F0F0F0; } .footer { text-align:center; padding:40px 0 20px; color:#9B9B9B; font-size:13px; }";

  let html = "<!DOCTYPE html><html><head><meta charset='UTF-8'><style>" + styles + "</style></head><body>";

  const title = safeString(templateData.title) || "Untitled Template";
  const description = safeString(templateData.description) || "";
  const icon = safeString(templateData.icon) || "📋";

  html += "<div class='cover'>";
  html += "<span class='emoji'>" + icon + "</span>";
  html += "<h1>" + title + "</h1>";
  if (description) html += "<p>" + description + "</p>";
  html += "</div>";

  for (const page of templateData.pages || []) {
    const pageIcon = safeString(page.icon) || "";
    const pageTitle = safeString(page.title) || "Untitled Page";
    html += "<div class='section'>";
    html += "<h2>" + pageIcon + " " + pageTitle + "</h2>";
    for (const block of page.blocks || []) {
      html += renderBlock(block);
    }
    html += "</div>";
  }

  for (const db of templateData.databases || []) {
    const dbIcon = safeString(db.icon) || "📊";
    const dbTitle = safeString(db.title) || "Database";
    const dbDescription = safeString(db.description) || "";

    html += "<div class='section'>";
    html += "<h2>" + dbIcon + " " + dbTitle + "</h2>";
    if (dbDescription) html += "<p style='color:#666;margin-bottom:14px;font-style:italic'>" + dbDescription + "</p>";

    html += "<table><tr>";
    for (const prop of db.properties || []) {
      html += "<th>" + (safeString(prop.name) || "Unnamed") + "</th>";
    }
    html += "</tr>";

    for (const row of db.sampleRows || []) {
      html += "<tr>";
      for (const prop of db.properties || []) {
        const propName = safeString(prop.name);
        let val: any = row.values?.[propName];
        if (typeof val === "boolean") val = val ? "☑" : "☐";
        else val = safeString(val);
        html += "<td>" + (val || "—") + "</td>";
      }
      html += "</tr>";
    }
    html += "</table>";
    html += "</div>";
  }

  html += "<div class='footer'><p>✨ Generated by AI ProductGen</p></div>";
  html += "</body></html>";

  return html;
}