import { NextRequest, NextResponse } from "next/server";
import { openai } from "@/lib/openai";
import { SYSTEM_PROMPTS } from "@/lib/prompts";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
    try {
        const { interviewId, content, history } = await req.json();

        // 1. Log user message to session/db if needed

        // 2. Generate next question
        const completion = await openai.chat.completions.create({
            model: "gpt-4o",
            messages: [
                { role: "system", content: SYSTEM_PROMPTS.MASTER + "\n" + SYSTEM_PROMPTS.INTERVIEW_QUESTION_GEN() },
                ...history.slice(-5).map((m: any) => ({ role: m.role === "ai" ? "assistant" : "user", content: m.content })),
                { role: "user", content }
            ],
        });

        const aiResponse = completion.choices[0].message.content || "";

        return NextResponse.json({ content: aiResponse });
    } catch (error: any) {
        console.error("Interview message failed:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
