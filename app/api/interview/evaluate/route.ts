import { NextRequest, NextResponse } from "next/server";
import { openai } from "@/lib/openai";
import { SYSTEM_PROMPTS } from "@/lib/prompts";

export async function POST(req: NextRequest) {
    try {
        const { question, answer } = await req.json();

        const completion = await openai.chat.completions.create({
            model: "gpt-4o",
            messages: [
                { role: "system", content: SYSTEM_PROMPTS.MASTER },
                { role: "user", content: SYSTEM_PROMPTS.EVALUATOR(question, answer) }
            ],
            response_format: { type: "json_object" }
        });

        const evaluation = JSON.parse(completion.choices[0].message.content || "{}");

        return NextResponse.json(evaluation);
    } catch (error: any) {
        console.error("Evaluation failed:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
