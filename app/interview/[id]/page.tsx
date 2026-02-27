"use client";

import { useState, useEffect, useRef } from "react";
import {
    Send,
    User,
    Cpu,
    Loader2,
    Trophy,
    CheckCircle2,
    AlertCircle,
    Lightbulb,
    ArrowRight,
    History
} from "lucide-react";
import { useSession } from "next-auth/react";
import { cn } from "@/lib/utils";
import React from "react";

export default function InterviewChat({ params }: { params: Promise<{ id: string }> }) {
    const { id } = React.use(params);
    const { data: session } = useSession();
    const [messages, setMessages] = useState<any[]>([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [evaluation, setEvaluation] = useState<any>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Initial welcome message from AI
    useEffect(() => {
        setMessages([
            {
                role: "ai",
                content: `Hello ${session?.user?.name || "Candidate"}! I'm your AI Interviewer. We'll be conducting a technical and behavioral interview today. Are you ready to begin with the first question?`
            }
        ]);
    }, [session]);

    const handleSend = async () => {
        if (!input || loading) return;

        const userMessage = { role: "user", content: input };
        setMessages((prev) => [...prev, userMessage]);
        setInput("");
        setLoading(true);
        setEvaluation(null);

        try {
            // 1. Get AI Question/Response (Streaming could be added here)
            const res = await fetch("/api/interview/message", {
                method: "POST",
                body: JSON.stringify({ interviewId: id, content: input, history: messages }),
                headers: { "Content-Type": "application/json" }
            });
            const data = await res.json();
            setMessages((prev) => [...prev, { role: "ai", content: data.content }]);

            // 2. Evaluate User's Answer
            const evalRes = await fetch("/api/interview/evaluate", {
                method: "POST",
                body: JSON.stringify({ question: messages[messages.length - 1].content, answer: input }),
                headers: { "Content-Type": "application/json" }
            });
            const evalData = await evalRes.json();
            setEvaluation(evalData);

        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-[calc(100vh-160px)] gap-6">
            <div className="flex items-center justify-between glass px-6 py-4 rounded-3xl border-white/5">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                        <Cpu className="text-primary w-5 h-5" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-bold">AI Interviewer</span>
                        <span className="text-xs text-green-400 flex items-center gap-1 font-bold tracking-widest"><div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" /> LIVE SESSION</span>
                    </div>
                </div>
                <div className="flex items-center gap-6">
                    <div className="hidden md:flex flex-col items-end">
                        <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Interview ID</span>
                        <span className="text-xs font-mono text-white/60">{id.slice(0, 8)}...</span>
                    </div>
                    <button className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold transition-all flex items-center gap-2">
                        <History className="w-3 h-3" /> View Progress
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto pr-4 custom-scrollbar flex flex-col gap-6">
                {messages.map((m, i) => (
                    <div key={i} className={cn(
                        "flex flex-col gap-3 max-w-[80%]",
                        m.role === "user" ? "ml-auto items-end" : "mr-auto items-start"
                    )}>
                        <div className={cn(
                            "flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/30",
                            m.role === "user" ? "flex-row-reverse" : "flex-row"
                        )}>
                            {m.role === "user" ? <><User className="w-3 h-3" /> You</> : <><Cpu className="w-3 h-3" /> AI Interviewer</>}
                        </div>
                        <div className={cn(
                            "p-5 rounded-3xl text-sm font-medium leading-relaxed font-outfit",
                            m.role === "user" ? "bg-primary text-white rounded-tr-none shadow-xl shadow-primary/10" : "glass text-white/80 rounded-tl-none border-white/10"
                        )}>
                            {m.content}
                        </div>
                    </div>
                ))}
                {loading && (
                    <div className="flex flex-col gap-3 mr-auto items-start animate-pulse">
                        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/30">
                            <Cpu className="w-3 h-3" /> AI Thinking
                        </div>
                        <div className="p-5 rounded-3xl text-sm glass text-white/40 rounded-tl-none border-white/10 italic">
                            Evaluating your response and formulating the next question...
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Evaluation Feedback Panel */}
            {evaluation && (
                <div className="glass p-6 rounded-[32px] border-primary/20 bg-primary/5 flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Trophy className="text-yellow-400 w-5 h-5" />
                            <span className="text-sm font-bold uppercase tracking-widest">Real-time Feedback</span>
                        </div>
                        <div className="text-xl font-black font-outfit text-primary">SCORE: {evaluation.score}/10</div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-2 text-xs font-bold text-green-400 uppercase tracking-widest">
                                <CheckCircle2 className="w-3 h-3" /> Key Strengths
                            </div>
                            <p className="text-xs text-white/60 font-medium leading-relaxed">{evaluation.strengths || "Good explanation of concepts."}</p>
                        </div>
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-2 text-xs font-bold text-red-100/40 uppercase tracking-widest">
                                <AlertCircle className="w-3 h-3" /> Improvement Tip
                            </div>
                            <p className="text-xs text-white/60 font-medium leading-relaxed">{evaluation.improvement_tip || "Try to provide more concrete examples."}</p>
                        </div>
                    </div>
                    <div className="pt-2 flex flex-col gap-2">
                        <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-widest">
                            <Lightbulb className="w-3 h-3" /> Ideal Answer Concept
                        </div>
                        <p className="text-xs text-white/40 font-medium italic line-clamp-2 hover:line-clamp-none transition-all">{evaluation.ideal_answer}</p>
                    </div>
                </div>
            )}

            {/* Input Area */}
            <div className="relative">
                <textarea
                    rows={1}
                    placeholder="Type your response here..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 pr-14 text-sm text-white/80 focus:outline-none focus:border-primary/50 transition-colors resize-none font-medium h-16 min-h-[64px]"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSend();
                        }
                    }}
                />
                <button
                    onClick={handleSend}
                    disabled={!input || loading}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center hover:scale-105 transition-transform disabled:opacity-50 disabled:scale-100 shadow-lg shadow-primary/20"
                >
                    <Send className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
}
