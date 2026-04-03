import { NextRequest, NextResponse } from "next/server";
import { generateWithClaude } from "@/lib/claude";
import { RESUME_GENERATOR_SYSTEM_PROMPT } from "@/lib/prompts/resume-generator";
import { ATS_OPTIMIZER_SYSTEM_PROMPT } from "@/lib/prompts/ats-optimizer";

export async function POST(request: NextRequest) {
  try {
    const { brief, atsOptimized } = await request.json();

    if (!brief || brief.trim().length < 10) {
      return NextResponse.json(
        { error: "Brief is too short. Please provide more details." },
        { status: 400 }
      );
    }

    // Generate resume from brief
    const result = await generateWithClaude(
      RESUME_GENERATOR_SYSTEM_PROMPT,
      brief
    );

    let resume;
    try {
      // Try to extract JSON from potential markdown code blocks
      const jsonMatch = result.match(/\{[\s\S]*\}/);
      resume = JSON.parse(jsonMatch ? jsonMatch[0] : result);
    } catch {
      return NextResponse.json(
        { error: "Failed to parse AI response" },
        { status: 500 }
      );
    }

    // ATS optimization pass if requested
    let atsContent = null;
    if (atsOptimized) {
      const atsResult = await generateWithClaude(
        ATS_OPTIMIZER_SYSTEM_PROMPT,
        JSON.stringify(resume)
      );
      try {
        const atsJsonMatch = atsResult.match(/\{[\s\S]*\}/);
        const parsed = JSON.parse(atsJsonMatch ? atsJsonMatch[0] : atsResult);
        atsContent = parsed.resume || parsed;
      } catch {
        // If ATS optimization fails, continue without it
      }
    }

    return NextResponse.json({
      resume: { ...resume, atsOptimized: !!atsOptimized },
      atsContent,
    });
  } catch (error) {
    console.error("Resume generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate resume" },
      { status: 500 }
    );
  }
}
