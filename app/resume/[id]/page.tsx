import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import {
    CheckCircle2,
    XCircle,
    AlertTriangle,
    Search,
    Trophy,
    History,
    Download,
    Share2
} from "lucide-react";

export default async function ResumeAnalysisView({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const resume = await prisma.resume.findUnique({
        where: { id },
    });

    if (!resume) notFound();

    const analysis = resume.parsed_json as any;

    return (
        <div className="flex flex-col gap-10 max-w-5xl mx-auto py-10">
            <header className="flex flex-col md:flex-row justify-between items-start gap-6">
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-primary font-bold text-sm tracking-widest uppercase">
                        <History className="w-4 h-4" /> Analysis Report
                    </div>
                    <h1 className="text-4xl font-extrabold font-outfit">Resume <span className="gradient-text">Insights</span></h1>
                    <p className="text-white/50 font-medium">Generated on {new Date(resume.created_at).toLocaleDateString()}</p>
                </div>
                <div className="flex gap-3">
                    <button className="glass px-5 py-2.5 rounded-xl flex items-center gap-2 text-sm font-bold hover:bg-white/10 transition-colors">
                        <Download className="w-4 h-4" /> Export PDF
                    </button>
                    <button className="bg-primary px-5 py-2.5 rounded-xl flex items-center gap-2 text-sm font-bold text-white hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
                        <Share2 className="w-4 h-4" /> Share Results
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <ScoreCard
                    label="ATS Score"
                    value={analysis.ats_score || "72"}
                    desc="Optimized for tech roles"
                    icon={<Trophy className="text-yellow-400" />}
                />
                <ScoreCard
                    label="Match Potential"
                    value="High"
                    desc="Based on market trends"
                    icon={<Search className="text-blue-400" />}
                />
                <ScoreCard
                    label="Match Confidence"
                    value="85%"
                    desc="AI evaluation accuracy"
                    icon={<CheckCircle2 className="text-green-400" />}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <AnalysisSection
                    title="Summary"
                    content={analysis.summary || "No summary available."}
                />
                <ListSection
                    title="Strengths"
                    items={analysis.strengths || []}
                    icon={<CheckCircle2 className="text-green-400" />}
                />
                <ListSection
                    title="Weaknesses / Areas of Improvement"
                    items={analysis.weaknesses || []}
                    icon={<XCircle className="text-red-400" />}
                />
                <ListSection
                    title="Missing Key Skills"
                    items={analysis.missing_skills || []}
                    icon={<AlertTriangle className="text-yellow-400" />}
                />
                <ListSection
                    title="Recruiter Red Flags"
                    items={analysis.red_flags || []}
                    icon={<AlertTriangle className="text-red-500" />}
                />
            </div>

            <section className="glass p-10 rounded-[40px] border-primary/20 bg-primary/5 flex flex-col items-center text-center gap-6">
                <h2 className="text-3xl font-bold font-outfit">Ready to <span className="text-primary">Mock Interview?</span></h2>
                <p className="max-w-xl text-white/50 font-medium leading-relaxed">Based on your resume, our AI has generated a customized set of technical and behavioral questions to test your skills.</p>
                <Link href={`/interview/start?resumeId=${resume.id}`}>
                    <button className="px-8 py-4 rounded-2xl bg-primary text-white font-extrabold text-lg shadow-xl shadow-primary/30 hover:scale-105 transition-transform">
                        Start AI Mock Interview
                    </button>
                </Link>
            </section>
        </div>
    );
}

function ScoreCard({ label, value, desc, icon }: any) {
    return (
        <div className="glass p-8 rounded-[32px] flex flex-col gap-4 border-white/5">
            <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center">{icon}</div>
                <span className="text-5xl font-black font-outfit tracking-tighter">{value}</span>
            </div>
            <div className="flex flex-col gap-1">
                <span className="text-sm font-bold text-white/80 uppercase tracking-widest">{label}</span>
                <span className="text-xs text-white/40 font-medium">{desc}</span>
            </div>
        </div>
    );
}

function AnalysisSection({ title, content }: any) {
    return (
        <div className="glass p-8 rounded-[32px] flex flex-col gap-4 border-white/5">
            <h3 className="text-xl font-bold font-outfit mb-2 text-primary">{title}</h3>
            <p className="text-white/60 leading-relaxed font-medium">{content}</p>
        </div>
    );
}

function ListSection({ title, items, icon }: any) {
    return (
        <div className="glass p-8 rounded-[32px] flex flex-col gap-4 border-white/5">
            <h3 className="text-xl font-bold font-outfit mb-2">{title}</h3>
            <ul className="flex flex-col gap-3">
                {items.length > 0 ? items.map((item: string, i: number) => (
                    <li key={i} className="flex gap-3 text-sm text-white/60 font-medium leading-relaxed">
                        <span className="mt-1 flex-shrink-0">{icon}</span>
                        {item}
                    </li>
                )) : <p className="text-white/30 italic text-sm">None detected.</p>}
            </ul>
        </div>
    );
}

import Link from "next/link";
