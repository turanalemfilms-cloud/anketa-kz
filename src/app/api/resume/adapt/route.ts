import { NextRequest, NextResponse } from "next/server";
import { generateWithClaude } from "@/lib/claude";
import { ATS_OPTIMIZER_SYSTEM_PROMPT } from "@/lib/prompts/ats-optimizer";

export async function POST(request: NextRequest) {
  try {
    const { resume, jobDescription } = await request.json();

    if (!resume) {
      return NextResponse.json(
        { error: "Resume data is required" },
        { status: 400 }
      );
    }

    let prompt = JSON.stringify(resume);
    if (jobDescription) {
      prompt += `\n\nOptimize this resume specifically for the following job description:\n${jobDescription}`;
    }

    const result = await generateWithClaude(
      ATS_OPTIMIZER_SYSTEM_PROMPT,
      prompt
    );

    let parsed;
    try {
      const jsonMatch = result.match(/\{[\s\S]*\}/);
      parsed = JSON.parse(jsonMatch ? jsonMatch[0] : result);
    } catch {
      return NextResponse.json(
        { error: "Failed to parse ATS optimization result" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      atsContent: parsed.resume || parsed,
      changes: parsed.changes || [],
    });
  } catch (error) {
    console.error("ATS adaptation error:", error);
    return NextResponse.json(
      { error: "Failed to optimize resume" },
      { status: 500 }
    );
  }
}
