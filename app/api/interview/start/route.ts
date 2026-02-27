import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const { role, level, resumeId } = await req.json();

        const interview = await prisma.interview.create({
            data: {
                user_id: session.user.id,
                role: `${level} ${role}`,
                transcript: "",
                final_score: 0,
            },
        });

        return NextResponse.json(interview);
    } catch (error: any) {
        console.error("Interview start failed:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
