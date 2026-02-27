"use client";

import { useState } from "react";
import { Search, Rocket, Briefcase, CheckCircle2, Loader2, Target, AlertTriangle } from "lucide-react";

export default function JobMatch() {
    const [jd, setJd] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [result, setResult] = useState<any>(null);

    const handleMatch = async () => {
        if (!jd) return;
        setLoading(true);
        setResult(null);
        setError(null);

        try {
            const res = await fetch("/api/ai/match", {
                method: "POST",
                body: JSON.stringify({ jd }),
                headers: { "Content-Type": "application/json" }
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Failed to calculate match");
            }

            setResult(data);
        } catch (err: any) {
            console.error(err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto flex flex-col gap-10 py-10">
            <div className="flex flex-col gap-4 text-center">
                <h1 className="text-4xl font-extrabold font-outfit tracking-tight">
                    Job <span className="gradient-text">Description Matcher</span>
                </h1>
                <p className="text-white/50 text-lg max-w-2xl mx-auto">
                    Paste the job description you're applying for and see how well your latest resume aligns with the requirements.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="flex flex-col gap-6">
                    <div className="glass p-8 rounded-[40px] border-white/5 flex flex-col gap-4">
                        <h2 className="text-xl font-bold font-outfit flex items-center gap-2">
                            <Briefcase className="w-5 h-5 text-primary" /> Job Description
                        </h2>
                        <textarea
                            className="w-full h-80 bg-white/5 border border-white/10 rounded-2xl p-4 text-sm text-white/70 focus:outline-none focus:border-primary/50 transition-colors resize-none"
                            placeholder="Paste the job requirements here..."
                            value={jd}
                            onChange={(e) => setJd(e.target.value)}
                        />
                        <button
                            onClick={handleMatch}
                            disabled={loading || !jd}
                            className="w-full py-4 rounded-xl bg-primary text-white font-extrabold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-2"
                        >
                            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Rocket className="w-5 h-5" /> Calculate Match</>}
                        </button>
                    </div>
                </div>

                <div className="flex flex-col gap-6">
                    {error && (
                        <div className="glass p-6 rounded-3xl border-red-500/20 bg-red-500/5 flex flex-col gap-3 animate-in fade-in slide-in-from-top-4">
                            <h3 className="text-red-400 font-bold flex items-center gap-2">
                                <AlertTriangle className="w-5 h-5" /> Error
                            </h3>
                            <p className="text-sm text-white/60">{error}</p>
                            {error.includes("quota") && (
                                <p className="text-xs text-white/40 italic">Note: Your OpenAI API quota has been exceeded. Please check your billing dashboard.</p>
                            )}
                        </div>
                    )}

                    {result ? (
                        <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-right-4 duration-500">
                            <div className="glass p-8 rounded-[40px] border-primary/20 bg-primary/5 flex flex-col items-center text-center gap-3">
                                <Target className="w-10 h-10 text-primary" />
                                <span className="text-5xl font-black font-outfit tracking-tighter text-white">{result.match_percentage}%</span>
                                <span className="text-sm font-bold text-primary uppercase tracking-widest">Match Score</span>
                                <p className="text-xs text-white/40 font-medium px-4">Based on skills, experience, and key requirements.</p>
                            </div>

                            <div className="glass p-6 rounded-3xl border-white/5 flex flex-col gap-4">
                                <h3 className="font-bold font-outfit flex items-center gap-2 text-green-400">
                                    <CheckCircle2 className="w-4 h-4" /> Matching Skills
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {result.matching_skills && result.matching_skills.length > 0 ? (
                                        result.matching_skills.map((s: string, i: number) => (
                                            <span key={i} className="px-3 py-1 bg-green-400/10 text-green-400 text-xs font-bold rounded-full border border-green-400/20">{s}</span>
                                        ))
                                    ) : (
                                        <p className="text-xs text-white/20 italic">No direct skill matches found.</p>
                                    )}
                                </div>
                            </div>

                            <div className="glass p-6 rounded-3xl border-white/5 flex flex-col gap-4">
                                <h3 className="font-bold font-outfit flex items-center gap-2 text-red-400">
                                    <AlertTriangle className="w-4 h-4" /> Missing Gap
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {result.missing_skills && result.missing_skills.length > 0 ? (
                                        result.missing_skills.map((s: string, i: number) => (
                                            <span key={i} className="px-3 py-1 bg-red-400/10 text-red-400 text-xs font-bold rounded-full border border-red-400/20">{s}</span>
                                        ))
                                    ) : (
                                        <p className="text-xs text-white/20 italic">No major gaps identified.</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    ) : (
                        !error && (
                            <div className="glass p-8 rounded-[40px] border-white/5 flex flex-col items-center justify-center text-center gap-6 h-full min-h-[400px]">
                                <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center">
                                    <Target className="w-10 h-10 text-white/10" />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <h3 className="text-xl font-bold font-outfit text-white/30">Analysis Awaiting</h3>
                                    <p className="text-sm text-white/20 max-w-[200px]">Enter the JD to see your hiring probability and gaps.</p>
                                </div>
                            </div>
                        )
                    )}
                </div>
            </div>
        </div>
    );
}
