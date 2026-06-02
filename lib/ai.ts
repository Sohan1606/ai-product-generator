import Groq from "groq-sdk";

export interface GenerationRequest {
  topic: string;
  type: string;
  style: string;
  audience: string;
  additionalDetails?: string;
}

type NotionTemplateIcon = {
  type?: string;
  emoji?: string;
};

type NotionBlock = {
  type: string;
  content: string;
  color?: string;
  icon?: string;
};

type NotionPage = {
  title: string;
  description?: string;
  icon?: string;
  blocks: NotionBlock[];
};

type NotionDatabaseProperty = {
  name: string;
  type: string;
  options?: Record<string, unknown>;
};

type NotionDatabaseSampleRow = Record<string, unknown>;

type NotionDatabase = {
  name: string;
  description?: string;
  properties: NotionDatabaseProperty[];
  sampleRows: NotionDatabaseSampleRow[];
};

export type NotionTemplateJson = {
  title: string;
  description: string;
  longDescription: string;
  icon: NotionTemplateIcon | string;
  sellingPoints: string[];
  price_suggestion: string;
  pages: NotionPage[];
  databases: NotionDatabase[];
};

function getGroqClient() {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    // Important: don't throw at module evaluation time (breaks `next build` in CI/dev).
    // This error will surface only when the generator functions are invoked.
    throw new Error("Missing GROQ_API_KEY in environment variables.");
  }
  return new Groq({ apiKey });
}

export async function generateNotionTemplate(request: GenerationRequest) {
  const groq = getGroqClient();
  
  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "system",
        content: `You are an expert Notion template designer. You create professional, beautiful Notion templates.

CRITICAL RULES:
- Return ONLY valid JSON, no other text
- ALL property options must be SIMPLE STRINGS, never objects
- ALL block content must be plain text strings
- Use real, valuable content - not placeholders
- Every page must have at least 5 blocks
- Every database must have at least 3 sample rows`,
      },
      {
        role: "user",
        content: `Create a complete professional Notion template for: "${request.topic}"

Style: ${request.style || "modern and clean"}
Audience: ${request.audience || "general users"}
Extra requirements: ${request.additionalDetails || "none"}

Return JSON in EXACTLY this format. Pay attention to the examples:

{
  "title": "Template Name Here",
  "description": "One line selling description",
  "longDescription": "Detailed 3-4 sentence description for Gumroad listing",
  "icon": "📋",
  "sellingPoints": [
    "First selling point",
    "Second selling point", 
    "Third selling point",
    "Fourth selling point"
  ],
  "price_suggestion": "$19",
  "pages": [
    {
      "title": "Welcome",
      "icon": "👋",
      "blocks": [
        { "type": "heading_1", "content": "Welcome to Your Template" },
        { "type": "paragraph", "content": "This is a complete description paragraph explaining what this template does and how to use it. Make it detailed and helpful." },
        { "type": "callout", "content": "Get started by filling in your information below", "icon": "💡", "color": "blue" },
        { "type": "heading_2", "content": "How to Use" },
        { "type": "bulleted_list", "content": "First step explanation" },
        { "type": "bulleted_list", "content": "Second step explanation" },
        { "type": "bulleted_list", "content": "Third step explanation" },
        { "type": "divider", "content": "" },
        { "type": "quote", "content": "An inspirational quote relevant to the topic" }
      ]
    },
    {
      "title": "Getting Started",
      "icon": "🚀",
      "blocks": [
        { "type": "heading_1", "content": "Quick Start Guide" },
        { "type": "paragraph", "content": "Detailed paragraph about how to get started with this template." },
        { "type": "heading_2", "content": "Step 1: Setup" },
        { "type": "paragraph", "content": "Detailed instructions for the first step." },
        { "type": "heading_2", "content": "Step 2: Customize" },
        { "type": "paragraph", "content": "Detailed instructions for the second step." }
      ]
    },
    {
      "title": "Tips and Tricks",
      "icon": "💡",
      "blocks": [
        { "type": "heading_1", "content": "Pro Tips" },
        { "type": "callout", "content": "First professional tip about using this template", "icon": "⭐", "color": "yellow" },
        { "type": "callout", "content": "Second tip for getting the most value", "icon": "🎯", "color": "green" },
        { "type": "callout", "content": "Third tip for advanced users", "icon": "🚀", "color": "purple" }
      ]
    }
  ],
  "databases": [
    {
      "title": "Main Tracker",
      "icon": "📊",
      "description": "Track your daily progress here",
      "properties": [
        { "name": "Name", "type": "title", "options": [] },
        { "name": "Category", "type": "select", "options": ["Personal", "Work", "Health"] },
        { "name": "Status", "type": "select", "options": ["Not Started", "In Progress", "Done"] },
        { "name": "Priority", "type": "select", "options": ["Low", "Medium", "High"] },
        { "name": "Date", "type": "date", "options": [] },
        { "name": "Completed", "type": "checkbox", "options": [] }
      ],
      "sampleRows": [
        { "values": { "Name": "First sample item", "Category": "Personal", "Status": "In Progress", "Priority": "High", "Completed": false } },
        { "values": { "Name": "Second sample item", "Category": "Work", "Status": "Done", "Priority": "Medium", "Completed": true } },
        { "values": { "Name": "Third sample item", "Category": "Health", "Status": "Not Started", "Priority": "Low", "Completed": false } }
      ]
    },
    {
      "title": "Secondary List",
      "icon": "📝",
      "description": "Additional tracking for related items",
      "properties": [
        { "name": "Item", "type": "title", "options": [] },
        { "name": "Type", "type": "select", "options": ["Type A", "Type B", "Type C"] },
        { "name": "Notes", "type": "text", "options": [] },
        { "name": "Done", "type": "checkbox", "options": [] }
      ],
      "sampleRows": [
        { "values": { "Item": "Example item one", "Type": "Type A", "Notes": "Some helpful notes here", "Done": false } },
        { "values": { "Item": "Example item two", "Type": "Type B", "Notes": "More notes about this item", "Done": true } },
        { "values": { "Item": "Example item three", "Type": "Type C", "Notes": "Final notes example", "Done": false } }
      ]
    }
  ]
}

IMPORTANT:
- options array must contain SIMPLE STRINGS like "Low", "Medium", "High" - NEVER objects
- Generate REAL valuable content for the topic "${request.topic}"
- Each page needs at least 5 blocks with real content
- Each database needs at least 3 sample rows with realistic data
- Make it look like a premium $19-29 template`,
      },
    ],
    temperature: 0.7,
    max_tokens: 8000,
    response_format: { type: "json_object" },
  });

  const content = response.choices[0]?.message?.content;
  if (!content) throw new Error("No response from AI");
  return JSON.parse(content);
}

type EbookCoverDesign = {
  primaryColor: string;
  secondaryColor: string;
};

type EbookIntro = {
  title: string;
  content: string;
};

type EbookSection = {
  heading: string;
  content: string;
  type: string;
};

type EbookChapter = {
  number: number;
  title: string;
  subtitle: string;
  sections: EbookSection[];
};

type EbookConclusion = {
  title: string;
  content: string;
};

type EbookBonusSection = {
  title: string;
  content: string;
};

export type EbookContentJson = {
  title: string;
  subtitle: string;
  author: string;
  description: string;
  sellingPoints: string[];
  price_suggestion: string;
  coverDesign: EbookCoverDesign;
  tableOfContents: string[];
  introduction: EbookIntro;
  chapters: EbookChapter[];
  conclusion: EbookConclusion;
  bonusSection: EbookBonusSection;
};

export async function generateEbookContent(
  request: GenerationRequest
): Promise<EbookContentJson> {
  const { topic, type, style, audience, additionalDetails } = request;

  try {
    const groq = getGroqClient();

    const systemPrompt =
      "You are a professional author and editor specializing in high-value educational ebooks. " +
      "You write engaging, structured, and accurate content. " +
      "Return ONLY valid JSON (no markdown, no commentary). " +
      "Follow the schema exactly. " +
      "Each chapter must contain at least 4 sections. " +
      "Each section content must be roughly 200-400 words, detailed and specific. " +
      "Write in a consistent voice that matches the provided style and is tailored to the audience. " +
      "Create a clear table of contents, a strong introduction, and a practical conclusion + bonus section.";

    const userPrompt =
      `Generate a complete eBook JSON for the following product:\n\n` +
      `Topic: ${topic}\n` +
      `Type: ${type}\n` +
      `Style: ${style}\n` +
      `Audience: ${audience}\n` +
      (additionalDetails
        ? `Additional details: ${additionalDetails}\n`
        : "") +
      `\nRequirements (schema):\n` +
      `- Top-level JSON must include: title, subtitle, author, description, sellingPoints, price_suggestion, coverDesign, tableOfContents, introduction, chapters, conclusion, bonusSection\n` +
      `- coverDesign must include: primaryColor, secondaryColor\n` +
      `- introduction must include: title, content\n` +
      `- chapters is an array of chapters; each chapter must have: number, title, subtitle, sections\n` +
      `- sections is an array with at least 4 sections per chapter; each section must have: heading, content, type\n` +
      `- Each section content must be approximately 200-400 words\n` +
      `- conclusion must include: title, content\n` +
      `- bonusSection must include: title, content\n\n` +
      `Make the content practical and coherent across chapters.`;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
    });

    const raw = completion.choices?.[0]?.message?.content;
    if (!raw) throw new Error("Empty response from Groq.");

    const parsed = JSON.parse(raw) as EbookContentJson;

    // Minimal runtime validation
    if (!parsed || typeof parsed !== "object") {
      throw new Error("Groq returned invalid JSON shape for eBook.");
    }

    if (!Array.isArray(parsed.chapters) || parsed.chapters.length < 1) {
      throw new Error("eBook JSON missing chapters array.");
    }

    return parsed;
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    throw new Error(`generateEbookContent failed: ${message}`);
  }
}

