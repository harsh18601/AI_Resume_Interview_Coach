"use client";

import { useSession } from "next-auth/react";
import {
    FileText,
    MessageSquare,
    ArrowUpRight,
    Plus,
    Clock,
    CheckCircle2
} from "lucide-react";
import Link from "next/link";

export default function Dashboard() {
    const { data: session } = useSession();

    return (
        <div className="flex flex-col gap-10">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="flex flex-col gap-2">
                    <h1 className="text-4xl font-extrabold font-outfit">Welcome back, <span className="gradient-text">{session?.user?.name || "Candidate"}</span></h1>
                    <p className="text-white/50 font-medium">Here's an overview of your career progress.</p>
                </div>
                <div className="flex gap-4">
                    <Link href="/resume">
                        <button className="px-6 py-3 rounded-xl bg-primary text-white font-bold flex items-center gap-2 hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
                            <Plus className="w-5 h-5" /> Analyze Resume
                        </button>
                    </Link>
                </div>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard
                    icon={<FileText className="text-blue-400" />}
                    label="Resumes Analyzed"
                    value="0"
                    trend="+0 this week"
                />
                <StatCard
                    icon={<MessageSquare className="text-green-400" />}
                    label="Mock Interviews"
                    value="0"
                    trend="+0 this week"
                />
                <StatCard
                    icon={<CheckCircle2 className="text-purple-400" />}
                    label="Avg. ATS Score"
                    value="N/A"
                    trend="Keep improving!"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* Recent Activity */}
                <section className="flex flex-col gap-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-bold font-outfit flex items-center gap-2">
                            <Clock className="w-5 h-5 text-primary" /> Recent Activity
                        </h2>
                    </div>
                    <div className="glass rounded-3xl p-8 flex flex-col items-center justify-center text-center gap-4 min-h-[300px]">
                        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                            <FileText className="w-8 h-8 text-white/20" />
                        </div>
                        <p className="text-white/40 font-medium">No activity yet. Boost your chances by analyzing your resume.</p>
                        <Link href="/resume" className="text-primary font-bold hover:underline">Get started now</Link>
                    </div>
                </section>

                {/* Recommended Actions */}
                <section className="flex flex-col gap-6">
                    <h2 className="text-2xl font-bold font-outfit">Recommended Actions</h2>
                    <div className="flex flex-col gap-4">
                        <ActionItem
                            title="Practice System Design"
                            description="Users with your profile are currently losing points here."
                            link="/interview"
                        />
                        <ActionItem
                            title="Update Keywords"
                            description="Your resume is missing 'Scalability' and 'Distributed Systems'."
                            link="/resume"
                        />
                    </div>
                </section>
            </div>
        </div>
    );
}

function StatCard({ icon, label, value, trend }: any) {
    return (
        <div className="glass p-6 rounded-3xl flex flex-col gap-4 border-white/5 hover:border-white/10 transition-all">
            <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center">
                    {icon}
                </div>
                <span className="text-xs font-bold text-white/30 uppercase tracking-widest">{trend}</span>
            </div>
            <div className="flex flex-col gap-1">
                <span className="text-3xl font-bold font-outfit">{value}</span>
                <span className="text-sm text-white/50 font-medium">{label}</span>
            </div>
        </div>
    );
}

function ActionItem({ title, description, link }: any) {
    return (
        <Link href={link} className="glass p-5 rounded-2xl border-white/5 hover:border-primary/20 transition-all group flex items-center justify-between">
            <div className="flex flex-col gap-1">
                <h3 className="font-bold text-white">{title}</h3>
                <p className="text-xs text-white/40">{description}</p>
            </div>
            <ArrowUpRight className="w-5 h-5 text-white/20 group-hover:text-primary transition-colors" />
        </Link>
    );
}
