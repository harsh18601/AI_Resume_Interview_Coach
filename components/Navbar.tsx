"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Button } from "./ui/button";
import {
    LayoutDashboard,
    FileText,
    MessageSquare,
    LogOut,
    User,
    Zap
} from "lucide-react";

export default function Navbar() {
    const { data: session } = useSession();

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-white/10 glass">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex items-center gap-2">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20">
                                <Zap className="text-white w-6 h-6" />
                            </div>
                            <span className="text-xl font-bold font-outfit gradient-text">
                                CoachAI
                            </span>
                        </Link>
                    </div>

                    <div className="hidden md:flex items-center gap-8 text-sm font-medium">
                        <Link href="/dashboard" className="hover:text-primary transition-colors flex items-center gap-2">
                            <LayoutDashboard className="w-4 h-4" /> Dashboard
                        </Link>
                        <Link href="/resume" className="hover:text-primary transition-colors flex items-center gap-2">
                            <FileText className="w-4 h-4" /> Resume Analyze
                        </Link>
                        <Link href="/job-match" className="hover:text-primary transition-colors flex items-center gap-2">
                            <Zap className="w-4 h-4" /> Job Matcher
                        </Link>
                        <Link href="/interview/start" className="hover:text-primary transition-colors flex items-center gap-2">
                            <MessageSquare className="w-4 h-4" /> Mock Interview
                        </Link>
                    </div>

                    <div className="flex items-center gap-4">
                        {session ? (
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                                    <User className="w-4 h-4 text-primary" />
                                    <span className="text-xs">{session.user?.email}</span>
                                </div>
                                <button
                                    onClick={() => signOut()}
                                    className="p-2 rounded-full hover:bg-white/10 text-red-400 transition-colors"
                                    title="Logout"
                                >
                                    <LogOut className="w-5 h-5" />
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-4">
                                <Link href="/auth/login" className="text-sm font-medium hover:text-primary transition-colors">
                                    Login
                                </Link>
                                <Link href="/auth/register">
                                    <button className="px-5 py-2.5 rounded-xl bg-primary text-white font-bold hover:scale-105 transition-transform shadow-lg shadow-primary/25">
                                        Get Started
                                    </button>
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
