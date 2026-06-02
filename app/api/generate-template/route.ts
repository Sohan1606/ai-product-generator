import { NextRequest, NextResponse } from "next/server";

import {
  generateNotionHTML,
  generateNotionMarkdown,
} from "@/lib/notion";
import { generateNotionTemplate, type GenerationRequest } from "@/lib/ai";

type GenerateTemplateBody = {
  topic?: string;
  style?: string;
  audience?: string;
  additionalDetails?: string;
  type?: string;
};

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as GenerateTemplateBody;

    const topic = body?.topic;
    const style = body?.style ?? "";
    const audience = body?.audience ?? "";
    const additionalDetails = body?.additionalDetails;
    const type = body?.type ?? "";

    if (!topic || typeof topic !== "string" || !topic.trim()) {
      return NextResponse.json(
        { success: false, error: "Missing topic" },
        { status: 400 }
      );
    }

    const request: GenerationRequest = {
      topic: topic.trim(),
      type: type || "Notion Template",
      style,
      audience,
      additionalDetails,
    };

    const template = await generateNotionTemplate(request);

    const markdown = generateNotionMarkdown(template);
    const html = generateNotionHTML(template);

    return NextResponse.json({
      success: true,
      template,
      markdown,
      html,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}

