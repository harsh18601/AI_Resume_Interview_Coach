import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import { openai } from "@/lib/openai";
import { SYSTEM_PROMPTS } from "@/lib/prompts";

export async function POST(req: NextRequest) {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const { jd } = await req.json();

        if (!jd) {
            return NextResponse.json({ error: "No JD provided" }, { status: 400 });
        }

        // Get latest resume
        const resume = await prisma.resume.findFirst({
            where: { user_id: session.user.id },
            orderBy: { created_at: "desc" }
        });

        if (!resume) {
            return NextResponse.json({ error: "Please upload a resume first" }, { status: 400 });
        }

        // Analyze with OpenAI
        const completion = await openai.chat.completions.create({
            model: "gpt-4o",
            messages: [
                { role: "system", content: SYSTEM_PROMPTS.MASTER },
                { role: "user", content: SYSTEM_PROMPTS.JOB_MATCH(resume.raw_text, jd) }
            ],
            response_format: { type: "json_object" }
        });

        const analysis = JSON.parse(completion.choices[0].message.content || "{}");

        return NextResponse.json(analysis);
    } catch (error: any) {
        console.error("Job match failed:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
