import Link from "next/link";
import {
  Zap,
  Search,
  MessageCircle,
  Trophy,
  ArrowRight,
  ShieldCheck,
  Rocket
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col gap-24 pb-20">
      {/* Hero Section */}
      <section className="relative pt-20 flex flex-col items-center text-center gap-8">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/20 blur-[120px] rounded-full -z-10" />

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-primary animate-pulse">
          <Zap className="w-3 h-3" /> Powered by GPT-4o
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold font-outfit leading-tight max-w-4xl tracking-tight">
          Ace Your Career with <br />
          <span className="gradient-text">AI-Powered Coaching</span>
        </h1>

        <p className="text-lg text-white/60 max-w-2xl font-medium">
          The all-in-one platform for resume analysis, ATS optimization, and realistic mock interviews. Get hired faster with data-driven insights.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
          <Link href="/auth/register">
            <button className="px-8 py-4 rounded-2xl bg-primary text-white font-extrabold text-lg flex items-center gap-2 hover:scale-105 transition-transform shadow-xl shadow-primary/30 group">
              Start Free Trial <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
          <Link href="#features">
            <button className="px-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-bold text-lg hover:bg-white/10 transition-colors">
              Explore Features
            </button>
          </Link>
        </div>

        {/* Floating Stat Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 w-full max-w-4xl">
          {[
            { icon: Search, label: "ATS Check", color: "text-blue-400" },
            { icon: MessageCircle, label: "Real Interviews", color: "text-green-400" },
            { icon: Trophy, label: "Performance Score", color: "text-yellow-400" },
            { icon: ShieldCheck, label: "Data Secured", color: "text-purple-400" },
          ].map((item, i) => (
            <div key={i} className="glass p-4 rounded-2xl flex flex-col items-center gap-2 border-white/5 group hover:border-white/20 transition-all">
              <item.icon className={`w-6 h-6 ${item.color}`} />
              <span className="text-xs font-bold text-white/70 uppercase tracking-widest">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="flex flex-col gap-12 pt-10">
        <div className="flex flex-col items-center text-center gap-4">
          <h2 className="text-3xl md:text-5xl font-bold font-outfit">Core Features</h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/resume" className="block">
            <FeatureCard
              icon={<Search className="w-8 h-8 text-primary" />}
              title="ATS Score Checker"
              description="Upload your resume and get an instant ATS score. Identify keyword gaps and formatting issues hindering your application."
            />
          </Link>
          <Link href="/interview/start" className="block">
            <FeatureCard
              icon={<MessageCircle className="w-8 h-8 text-secondary" />}
              title="AI Mock Interviews"
              description="Practice with our AI interviewer. It adapts difficulty based on your role and real-time performance."
            />
          </Link>
          <Link href="/job-match" className="block">
            <FeatureCard
              icon={<Rocket className="w-8 h-8 text-accent" />}
              title="Job Matcher"
              description="Paste a job description and see how well you match. Get tailored suggestions to customize your resume."
            />
          </Link>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="glass p-8 rounded-3xl flex flex-col gap-6 border-white/5 hover:border-primary/30 transition-all group h-full hover:scale-[1.02] cursor-pointer">
      <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
        {icon}
      </div>
      <div className="flex flex-col gap-3">
        <h3 className="text-xl font-bold font-outfit text-white">{title}</h3>
        <p className="text-sm text-white/50 leading-relaxed font-medium">
          {description}
        </p>
      </div>
    </div>
  );
}
