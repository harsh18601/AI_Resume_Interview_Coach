"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Rocket, ShieldAlert, Cpu, Globe, Users, Trophy, ArrowRight, Loader2 } from "lucide-react";

function InterviewStartContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const resumeId = searchParams.get("resumeId");

    const [role, setRole] = useState("Software Engineer");
    const [level, setLevel] = useState("Mid-Level");
    const [loading, setLoading] = useState(false);

    const roles = [
        { title: "Software Engineer", icon: Cpu },
        { title: "Frontend Developer", icon: Globe },
        { title: "Fullstack Engineer", icon: Rocket },
        { title: "System Architect", icon: ShieldAlert },
        { title: "Engineering Manager", icon: Users },
    ];

    const handleStart = async () => {
        setLoading(true);
        try {
            const res = await fetch("/api/interview/start", {
                method: "POST",
                body: JSON.stringify({ role, level, resumeId }),
                headers: { "Content-Type": "application/json" }
            });
            const data = await res.json();
            router.push(`/interview/${data.id}`);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto flex flex-col gap-12 py-10">
            <div className="flex flex-col gap-4 text-center">
                <h1 className="text-4xl font-extrabold font-outfit">Configure Your <span className="gradient-text">Mock Interview</span></h1>
                <p className="text-white/50 text-lg">Select your target role and experience level. Our AI will tailor questions based on your background.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="flex flex-col gap-6">
                    <h2 className="text-xl font-bold font-outfit">Select Target Role</h2>
                    <div className="grid grid-cols-1 gap-3">
                        {roles.map((r) => (
                            <button
                                key={r.title}
                                onClick={() => setRole(r.title)}
                                className={`p-4 rounded-2xl flex items-center gap-4 border transition-all ${role === r.title ? 'bg-primary/10 border-primary text-primary' : 'bg-white/5 border-white/5 text-white/40 hover:border-white/20'}`}
                            >
                                <div className={`p-3 rounded-xl ${role === r.title ? 'bg-primary/20' : 'bg-white/5'}`}>
                                    <r.icon className="w-5 h-5" />
                                </div>
                                <span className="font-bold">{r.title}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col gap-8">
                    <div className="flex flex-col gap-6">
                        <h2 className="text-xl font-bold font-outfit">Experience Level</h2>
                        <div className="flex flex-wrap gap-3">
                            {["Junior", "Mid-Level", "Senior", "Lead"].map((l) => (
                                <button
                                    key={l}
                                    onClick={() => setLevel(l)}
                                    className={`px-6 py-3 rounded-xl border font-bold transition-all ${level === l ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20' : 'bg-white/5 border-white/5 text-white/40 hover:border-white/20'}`}
                                >
                                    {l}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="glass p-8 rounded-[40px] border-white/5 mt-auto flex flex-col gap-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center">
                                <Trophy className="text-primary w-6 h-6" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm font-bold text-white/50 uppercase tracking-widest leading-none">Interview Mode</span>
                                <span className="text-lg font-bold text-white">Realistic Combat</span>
                            </div>
                        </div>
                        <p className="text-xs text-white/30 font-medium leading-relaxed">
                            The AI will ask technical, system design, and behavioral questions. You will receive feedback after each response.
                        </p>
                        <button
                            onClick={handleStart}
                            disabled={loading}
                            className="w-full py-4 rounded-xl bg-primary text-white font-extrabold text-lg shadow-xl shadow-primary/25 hover:scale-[1.02] transition-transform flex items-center justify-center gap-3 disabled:opacity-50"
                        >
                            {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <>Enter Arena <ArrowRight className="w-5 h-5" /></>}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function InterviewStart() {
    return (
        <Suspense fallback={
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
                <Loader2 className="w-10 h-10 animate-spin text-primary" />
                <p className="text-white/40 font-bold animate-pulse">Loading interview configuration...</p>
            </div>
        }>
            <InterviewStartContent />
        </Suspense>
    );
}
