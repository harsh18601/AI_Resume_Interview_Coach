"use client";

import { useEffect, useState } from "react";
import {
    Trophy,
    Target,
    Search,
    Map,
    Rocket,
    CheckCircle2,
    ArrowRight,
    Loader2,
    Calendar
} from "lucide-react";
import Link from "next/link";
import React from "react";

export default function ReportPage({ searchParams }: { searchParams: Promise<any> }) {
    const params = React.use(searchParams);
    const [report, setReport] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // In real app, we fetch from API using interviewId
        // For now, assume it's passed or fetched
        setTimeout(() => {
            setReport({
                overall_score: 8.5,
                hire_recommendation: "Strong Hire",
                strengths: ["Clear communication of technical trade-offs", "Strong understanding of distributed systems"],
                weaknesses: ["Could improve depth in React internals", "Behavioral answers need more STAR structure"],
                "30_day_learning_plan": [
                    { week: 1, focus: "React Lifecycle & Hooks Deep Dive" },
                    { week: 2, focus: "System Design Patterns (Sharding, Load Balancing)" },
                    { week: 3, focus: "Behavioral Interview Prep (STAR Method)" },
                    { week: 4, focus: "Mock Interview Practice & Review" }
                ]
            });
            setLoading(false);
        }, 1000);
    }, []);

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
            <p className="text-white/40 font-bold animate-pulse">Generating your comprehensive performance report...</p>
        </div>
    );

    return (
        <div className="max-w-5xl mx-auto flex flex-col gap-10 py-10">
            <header className="flex flex-col items-center text-center gap-4">
                <div className="px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary tracking-widest uppercase">
                    Interview Status: Complete
                </div>
                <h1 className="text-5xl font-extrabold font-outfit">Your Performance <span className="gradient-text">Report</span></h1>
                <p className="text-white/50 text-lg max-w-2xl">A detailed analysis of your interview performance with a personalized growth roadmap.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="glass p-10 rounded-[40px] border-primary/20 bg-primary/5 flex flex-col items-center justify-center gap-4">
                    <Trophy className="w-16 h-16 text-yellow-400" />
                    <div className="flex flex-col items-center">
                        <span className="text-sm font-bold text-white/40 uppercase tracking-widest">Overall Score</span>
                        <span className="text-7xl font-black font-outfit text-white">{report.overall_score}</span>
                        <span className="text-lg font-bold text-primary mt-2">{report.hire_recommendation}</span>
                    </div>
                </div>

                <div className="flex flex-col gap-6">
                    <ReportList title="Strengths" items={report.strengths} color="text-green-400" icon={<CheckCircle2 />} />
                    <ReportList title="Weaknesses" items={report.weaknesses} color="text-red-400" icon={<Search />} />
                </div>
            </div>

            <section className="flex flex-col gap-8">
                <div className="flex items-center gap-3">
                    <Map className="w-6 h-6 text-primary" />
                    <h2 className="text-3xl font-bold font-outfit">30-Day <span className="text-primary">Learning Plan</span></h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {report["30_day_learning_plan"].map((step: any, i: number) => (
                        <div key={i} className="glass p-6 rounded-3xl border-white/5 flex flex-col gap-4 group hover:border-primary/30 transition-all">
                            <div className="flex items-center justify-between">
                                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center font-bold text-primary">0{i + 1}</div>
                                <Calendar className="w-4 h-4 text-white/20" />
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Week {step.week}</span>
                                <p className="text-sm font-bold text-white leading-relaxed">{step.focus}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <div className="flex justify-center gap-4 mt-10">
                <Link href="/dashboard">
                    <button className="px-8 py-4 rounded-2xl glass font-bold text-white hover:bg-white/10 transition-colors">
                        Back to Dashboard
                    </button>
                </Link>
                <Link href="/interview/start">
                    <button className="px-8 py-4 rounded-2xl bg-primary font-bold text-white shadow-xl shadow-primary/20 hover:scale-105 transition-transform flex items-center gap-2">
                        Try Another Role <ArrowRight className="w-5 h-5" />
                    </button>
                </Link>
            </div>
        </div>
    );
}

function ReportList({ title, items, color, icon }: any) {
    return (
        <div className="glass p-6 rounded-3xl border-white/5 flex flex-col gap-4">
            <h3 className={`font-bold font-outfit flex items-center gap-2 ${color}`}>
                {icon} {title}
            </h3>
            <ul className="flex flex-col gap-2">
                {items.map((item: string, i: number) => (
                    <li key={i} className="text-sm text-white/60 font-medium flex gap-2">
                        <span className="text-white/20">•</span> {item}
                    </li>
                ))}
            </ul>
        </div>
    )
}
