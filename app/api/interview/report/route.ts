import { NextRequest, NextResponse } from "next/server";
import { openai } from "@/lib/openai";
import { SYSTEM_PROMPTS } from "@/lib/prompts";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
    try {
        const { interviewId, transcript } = await req.json();

        const completion = await openai.chat.completions.create({
            model: "gpt-4o",
            messages: [
                { role: "system", content: SYSTEM_PROMPTS.MASTER },
                { role: "user", content: SYSTEM_PROMPTS.FINAL_REPORT(transcript) }
            ],
            response_format: { type: "json_object" }
        });

        const report = JSON.parse(completion.choices[0].message.content || "{}");

        // Update interview with final score and transcript
        await prisma.interview.update({
            where: { id: interviewId },
            data: {
                transcript,
                final_score: report.overall_score || 0,
            },
        });

        return NextResponse.json(report);
    } catch (error: any) {
        console.error("Report generation failed:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
