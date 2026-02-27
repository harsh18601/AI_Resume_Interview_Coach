import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { parseResume } from "@/lib/parser";
import { prisma } from "@/lib/prisma";
import { openai } from "@/lib/openai";
import { SYSTEM_PROMPTS } from "@/lib/prompts";

export async function POST(req: NextRequest) {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const formData = await req.formData();
        const file = formData.get("file") as File;

        if (!file) {
            return NextResponse.json({ error: "No file provided" }, { status: 400 });
        }

        const buffer = Buffer.from(await file.arrayBuffer());
        const text = await parseResume(buffer);

        // Analyze with OpenAI
        const completion = await openai.chat.completions.create({
            model: "gpt-4o",
            messages: [
                { role: "system", content: SYSTEM_PROMPTS.MASTER },
                { role: "user", content: SYSTEM_PROMPTS.RESUME_ANALYZER(text) }
            ],
            response_format: { type: "json_object" }
        });

        const analysis = JSON.parse(completion.choices[0].message.content || "{}");

        // Save to DB
        const resume = await prisma.resume.create({
            data: {
                user_id: session.user.id,
                raw_text: text,
                parsed_json: analysis,
                ats_score: analysis.ats_score || 0, // In case analysis includes it, otherwise we'll run a separate scorer
            },
        });

        return NextResponse.json(resume);
    } catch (error: any) {
        console.error("Resume upload failed:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
