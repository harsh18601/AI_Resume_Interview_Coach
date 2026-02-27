"use client";

import { useState } from "react";
import { Upload, FileText, CheckCircle2, Loader2, AlertCircle, ArrowUpRight } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ResumeUpload() {
    const [file, setFile] = useState<File | null>(null);
    const [status, setStatus] = useState<"idle" | "uploading" | "success" | "error">("idle");
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.[0]) {
            setFile(e.target.files[0]);
            setStatus("idle");
        }
    };

    const handleUpload = async () => {
        if (!file) return;

        setStatus("uploading");
        setError(null);

        const formData = new FormData();
        formData.append("file", file);

        try {
            const res = await fetch("/api/resume/upload", {
                method: "POST",
                body: formData,
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || "Upload failed");
            }

            const data = await res.json();
            setStatus("success");
            // Redirect to analysis page
            setTimeout(() => {
                router.push(`/resume/${data.id}`);
            }, 1500);
        } catch (err: any) {
            setStatus("error");
            setError(err.message);
        }
    };

    return (
        <div className="max-w-3xl mx-auto flex flex-col gap-10 py-10">
            <div className="flex flex-col gap-4 text-center">
                <h1 className="text-4xl font-extrabold font-outfit">Perfect Your <span className="gradient-text">Resume</span></h1>
                <p className="text-white/50 text-lg">Upload your resume and let our AI coach give you deep insights and ATS feedback.</p>
            </div>

            <div className={`glass relative group border-2 border-dashed transition-all p-12 rounded-[40px] flex flex-col items-center gap-6 ${status === 'uploading' ? 'opacity-50 pointer-events-none' : ''} ${file ? 'border-primary/50' : 'border-white/10'}`}>
                <input
                    type="file"
                    accept=".pdf,.docx"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />

                <div className={`w-20 h-20 rounded-3xl flex items-center justify-center transition-colors ${file ? 'bg-primary/20 text-primary' : 'bg-white/5 text-white/20'}`}>
                    {status === 'uploading' ? <Loader2 className="w-10 h-10 animate-spin" /> : <Upload className="w-10 h-10" />}
                </div>

                <div className="flex flex-col items-center gap-2">
                    <p className="text-xl font-bold font-outfit">
                        {file ? file.name : "Click or drag to upload"}
                    </p>
                    <p className="text-sm text-white/30 font-medium">Supports PDF, DOCX (Max 5MB)</p>
                </div>

                {status === 'success' && (
                    <div className="flex items-center gap-2 text-green-400 font-bold bg-green-400/10 px-4 py-2 rounded-full border border-green-400/20">
                        <CheckCircle2 className="w-4 h-4" /> Analyzed Successfully! Redirecting...
                    </div>
                )}

                {status === 'error' && (
                    <div className="flex items-center gap-2 text-red-400 font-bold bg-red-400/10 px-4 py-2 rounded-full border border-red-400/20">
                        <AlertCircle className="w-4 h-4" /> {error}
                    </div>
                )}
            </div>

            <button
                onClick={handleUpload}
                disabled={!file || status === 'uploading'}
                className="w-full py-4 rounded-2xl bg-primary text-white font-extrabold text-lg shadow-xl shadow-primary/20 hover:scale-[1.02] transition-transform disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-3"
            >
                {status === 'uploading' ? (
                    <> <Loader2 className="w-5 h-5 animate-spin" /> Analyzing with AI...</>
                ) : (
                    <>Analyze My Resume <ArrowUpRight className="w-5 h-5" /></>
                )}
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <UploadTip icon={<CheckCircle2 />} text="Use PDF for better results" />
                <UploadTip icon={<CheckCircle2 />} text="Ensure measurable metrics included" />
                <UploadTip icon={<CheckCircle2 />} text="Highlight your key achievements" />
                <UploadTip icon={<CheckCircle2 />} text="Keep formatting clean and readable" />
            </div>
        </div>
    );
}

function UploadTip({ icon, text }: any) {
    return (
        <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/5 border border-white/5 text-sm font-medium text-white/40">
            <span className="text-primary">{icon}</span>
            {text}
        </div>
    );
}
