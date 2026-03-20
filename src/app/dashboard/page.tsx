// src/app/dashboard/page.tsx — Dashboard Overview
"use client";
import { useSession } from "next-auth/react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Target, FileText, MessageSquare, Briefcase, ArrowRight, TrendingUp, Upload, Sparkles } from "lucide-react";

const cards = [
  { title: "Analyze Resume", desc: "Get ATS score and improvement tips", icon: Target, href: "/dashboard/analyzer", color: "from-amber-500/20 to-amber-600/5", border: "border-amber-500/20", iconColor: "text-amber-400" },
  { title: "Cover Letter", desc: "Generate a tailored cover letter", icon: FileText, href: "/dashboard/cover-letter", color: "from-teal-500/20 to-teal-600/5", border: "border-teal-500/20", iconColor: "text-teal-400" },
  { title: "Career Coach", desc: "Chat with your AI career advisor", icon: MessageSquare, href: "/dashboard/coach", color: "from-violet-500/20 to-violet-600/5", border: "border-violet-500/20", iconColor: "text-violet-400" },
  { title: "Job Matching", desc: "Find jobs that match your profile", icon: Briefcase, href: "/dashboard/jobs", color: "from-rose-500/20 to-rose-600/5", border: "border-rose-500/20", iconColor: "text-rose-400" },
];

export default function DashboardPage() {
  const { data: session } = useSession();
  const firstName = session?.user?.name?.split(" ")[0] || "there";

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Welcome */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-display font-bold mb-1">
          Good {getGreeting()}, <span className="text-gradient-gold">{firstName}</span> 👋
        </h1>
        <p className="text-muted-foreground">What would you like to work on today?</p>
      </motion.div>

      {/* Quick action */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <Link href="/dashboard/analyzer" className="group block glass-card rounded-2xl p-6 border border-amber-500/15 hover:border-amber-500/30 transition-all hover:shadow-lg hover:shadow-amber-500/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center">
                <Upload className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <h2 className="font-semibold text-lg">Upload & Analyze Your Resume</h2>
                <p className="text-muted-foreground text-sm">Get your ATS score, keyword analysis, and AI-powered suggestions in 30 seconds</p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-amber-400 group-hover:translate-x-1 transition-all" />
          </div>
        </Link>
      </motion.div>

      {/* Feature cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {cards.map((card, i) => (
          <motion.div key={card.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.05 }}>
            <Link href={card.href} className="group block">
              <div className={`p-5 rounded-2xl border ${card.border} bg-gradient-to-br ${card.color} glass-card-hover`}>
                <div className="flex items-start justify-between">
                  <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center ${card.iconColor} mb-3`}>
                    <card.icon className="w-5 h-5" />
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all opacity-0 group-hover:opacity-100" />
                </div>
                <h3 className="font-semibold mb-1">{card.title}</h3>
                <p className="text-muted-foreground text-sm">{card.desc}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Tips */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="glass-card rounded-2xl p-5 border border-white/5"
      >
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span className="text-sm font-semibold">Pro Tips</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-muted-foreground">
          {[
            { icon: TrendingUp, tip: "Upload your resume first to unlock personalized coaching and job matching." },
            { icon: Target, tip: "Aim for an ATS score above 80. Focus on keywords relevant to the job description." },
            { icon: FileText, tip: "Paste the job description when generating cover letters for best results." },
          ].map(({ icon: Icon, tip }) => (
            <div key={tip} className="flex gap-2">
              <Icon className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
              <span>{tip}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "morning";
  if (h < 17) return "afternoon";
  return "evening";
}
