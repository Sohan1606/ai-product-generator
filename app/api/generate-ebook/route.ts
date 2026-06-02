import { NextRequest, NextResponse } from "next/server";

import { generateEbookContent, type GenerationRequest } from "@/lib/ai";
import { generateEbookHTML } from "@/lib/pdf";

type GenerateEbookBody = {
  topic?: string;
  style?: string;
  audience?: string;
  additionalDetails?: string;
  type?: string;
};

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as GenerateEbookBody;

    const topic = body?.topic;
    const style = body?.style ?? "";
    const audience = body?.audience ?? "";
    const additionalDetails = body?.additionalDetails;
    const type = body?.type ?? "eBook";

    if (!topic || typeof topic !== "string" || !topic.trim()) {
      return NextResponse.json(
        { success: false, error: "Missing topic" },
        { status: 400 }
      );
    }

    const request: GenerationRequest = {
      topic: topic.trim(),
      type,
      style,
      audience,
      additionalDetails,
    };

    const ebook = await generateEbookContent(request);
    const html = generateEbookHTML(ebook);

    return NextResponse.json({
      success: true,
      ebook,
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

