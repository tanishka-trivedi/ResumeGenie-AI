"use client";
// src/components/dashboard/overview.tsx

import { motion } from "framer-motion";
import Link from "next/link";
import { FileText, MessageSquare, Briefcase, ArrowRight, ScanSearch, TrendingUp, Zap } from "lucide-react";
import { getScoreColor, getScoreLabel, formatDate } from "@/lib/utils";
import { ScoreRing } from "@/components/ui/score-ring";

interface Props {
  stats: { resumeCount: number; coverLetterCount: number; chatCount: number };
  latestAnalysis: {
    overallScore: number;
    atsScore: number;
    fileName: string;
    createdAt: string;
  } | null;
}

const quickActions = [
  {
    href: "/dashboard/analyzer",
    icon: ScanSearch,
    title: "Analyze Resume",
    desc: "Upload and get AI feedback",
    color: "from-amber-500/15 to-amber-600/5",
    border: "border-amber-500/20 hover:border-amber-500/40",
    iconColor: "text-amber-400",
    iconBg: "bg-amber-400/10",
  },
  {
    href: "/dashboard/cover-letter",
    icon: FileText,
    title: "Write Cover Letter",
    desc: "Generate in 30 seconds",
    color: "from-blue-500/15 to-blue-600/5",
    border: "border-blue-500/20 hover:border-blue-500/40",
    iconColor: "text-blue-400",
    iconBg: "bg-blue-400/10",
  },
  {
    href: "/dashboard/coach",
    icon: MessageSquare,
    title: "Career Coach",
    desc: "Ask anything about your career",
    color: "from-purple-500/15 to-purple-600/5",
    border: "border-purple-500/20 hover:border-purple-500/40",
    iconColor: "text-purple-400",
    iconBg: "bg-purple-400/10",
  },
  {
    href: "/dashboard/jobs",
    icon: Briefcase,
    title: "Find Jobs",
    desc: "AI-matched opportunities",
    color: "from-teal-500/15 to-teal-600/5",
    border: "border-teal-500/20 hover:border-teal-500/40",
    iconColor: "text-teal-400",
    iconBg: "bg-teal-400/10",
  },
];

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

export function DashboardOverview({ stats, latestAnalysis }: Props) {
  return (
    <motion.div variants={container} initial="hidden" animate="visible" className="space-y-8">
      {/* Stats row */}
      <motion.div variants={item} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Resumes Analyzed", value: stats.resumeCount, icon: ScanSearch, color: "text-amber-400" },
          { label: "Cover Letters", value: stats.coverLetterCount, icon: FileText, color: "text-blue-400" },
          { label: "Chat Sessions", value: stats.chatCount, icon: MessageSquare, color: "text-purple-400" },
          { label: "Latest Score", value: latestAnalysis?.overallScore ?? "—", icon: TrendingUp, color: getScoreColor(latestAnalysis?.overallScore ?? 0) },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="glass-card rounded-xl p-4 border border-border">
              <div className="flex items-start justify-between mb-3">
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div className={`font-display text-3xl font-bold mb-1 ${stat.color}`}>
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </div>
          );
        })}
      </motion.div>

      {/* Latest analysis + quick actions */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Latest analysis */}
        <motion.div variants={item} className="lg:col-span-2">
          <div className="glass-card rounded-2xl p-6 border border-border h-full">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-semibold text-base">Latest Analysis</h2>
              <Link href="/dashboard/analyzer" className="text-xs text-primary hover:text-amber-400 transition-colors flex items-center gap-1">
                View all <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            {latestAnalysis ? (
              <div className="text-center">
                <div className="relative inline-block mb-4">
                  <ScoreRing score={latestAnalysis.overallScore} size={120} strokeWidth={10} />
                </div>
                <div className={`font-semibold text-sm mb-1 ${getScoreColor(latestAnalysis.overallScore)}`}>
                  {getScoreLabel(latestAnalysis.overallScore)}
                </div>
                <p className="text-xs text-muted-foreground mb-4 truncate">{latestAnalysis.fileName}</p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-muted rounded-lg p-2">
                    <div className="text-muted-foreground mb-0.5">ATS Score</div>
                    <div className={`font-semibold ${getScoreColor(latestAnalysis.atsScore)}`}>
                      {latestAnalysis.atsScore}/100
                    </div>
                  </div>
                  <div className="bg-muted rounded-lg p-2">
                    <div className="text-muted-foreground mb-0.5">Analyzed</div>
                    <div className="font-semibold">{formatDate(latestAnalysis.createdAt)}</div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-48 text-center">
                <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-4">
                  <ScanSearch className="w-7 h-7 text-amber-400" />
                </div>
                <p className="text-sm text-muted-foreground mb-3">No resume analyzed yet</p>
                <Link
                  href="/dashboard/analyzer"
                  className="px-4 py-2 bg-primary text-primary-foreground text-xs font-semibold rounded-lg hover:bg-amber-400 transition-colors"
                >
                  Analyze Now
                </Link>
              </div>
            )}
          </div>
        </motion.div>

        {/* Quick actions */}
        <motion.div variants={item} className="lg:col-span-3">
          <div className="glass-card rounded-2xl p-6 border border-border h-full">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-4 h-4 text-amber-400" />
              <h2 className="font-display font-semibold text-base">Quick Actions</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <Link
                    key={action.href}
                    href={action.href}
                    className={`group relative p-4 rounded-xl border ${action.border} transition-all duration-200 overflow-hidden`}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${action.color} opacity-0 group-hover:opacity-100 transition-opacity`} />
                    <div className="relative flex items-start gap-3">
                      <div className={`w-9 h-9 rounded-lg ${action.iconBg} flex items-center justify-center flex-shrink-0`}>
                        <Icon className={`w-4.5 h-4.5 ${action.iconColor}`} />
                      </div>
                      <div>
                        <div className="text-sm font-semibold">{action.title}</div>
                        <div className="text-xs text-muted-foreground">{action.desc}</div>
                      </div>
                    </div>
                    <ArrowRight className={`absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 ${action.iconColor} opacity-0 group-hover:opacity-100 transition-all translate-x-0 group-hover:translate-x-1`} />
                  </Link>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Tips */}
      <motion.div variants={item} className="glass-card rounded-2xl p-6 border border-amber-500/15 bg-gradient-to-r from-amber-500/5 to-transparent">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-amber-400/10 flex items-center justify-center flex-shrink-0">
            <Zap className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <h3 className="font-semibold text-sm mb-1">Pro Tip: Tailor for Each Application</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Resumes tailored to specific job descriptions get 6x more interviews. Use our Cover Letter
              generator alongside Resume Analyzer for best results.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
