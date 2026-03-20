"use client";
// src/components/landing/hero.tsx

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Zap, Star } from "lucide-react";

const floatingBadges = [
  { icon: "🎯", label: "ATS Score: 94/100", delay: 0, x: "-left-4", y: "top-1/4" },
  { icon: "✉️", label: "Cover Letter Ready", delay: 0.3, x: "-right-4", y: "top-1/3" },
  { icon: "💼", label: "12 Job Matches", delay: 0.6, x: "-left-2", y: "bottom-1/4" },
];

const stats = [
  { value: "50K+", label: "Resumes analyzed" },
  { value: "94%", label: "Interview rate" },
  { value: "3min", label: "Average analysis" },
];

export function LandingHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 dot-grid opacity-30" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl" />

      {/* Decorative ring */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-amber-500/5" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-amber-500/8" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-medium mb-8"
        >
          <Zap className="w-3.5 h-3.5" />
          Powered by GPT-4o · Built for job seekers
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight mb-6"
        >
          Land your
          <br />
          <span className="text-gradient-gold">dream job</span>
          <br />
          with AI
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="max-w-2xl mx-auto text-lg sm:text-xl text-muted-foreground leading-relaxed mb-10"
        >
          Resume Genie analyzes your resume, scores it against ATS systems, generates
          personalized cover letters, and coaches you through every step of your job search.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <Link
            href="/auth/register"
            className="group flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-xl hover:bg-amber-400 transition-all duration-200 shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 hover:-translate-y-0.5"
          >
            Analyze Your Resume Free
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="#how-it-works"
            className="flex items-center gap-2 px-8 py-4 glass-card text-foreground font-medium rounded-xl hover:border-amber-500/30 transition-all duration-200"
          >
            See how it works
          </Link>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-6 mb-16 text-sm text-muted-foreground"
        >
          {["No credit card required", "Results in under 3 minutes", "Trusted by 50,000+ users"].map((item) => (
            <span key={item} className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-green-400" />
              {item}
            </span>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-3 max-w-lg mx-auto gap-8"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-3xl font-bold text-gradient-gold">{stat.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Hero visual / mockup */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="mt-20 relative max-w-4xl mx-auto"
        >
          <div className="glass-card rounded-2xl p-1 shadow-2xl shadow-black/40 border border-amber-500/10">
            {/* Window chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="px-4 py-1 bg-muted rounded-md text-xs text-muted-foreground">
                  app.resumegenie.ai/dashboard
                </div>
              </div>
            </div>

            {/* Dashboard preview */}
            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Score card */}
              <div className="glass-card rounded-xl p-4 text-left">
                <div className="text-xs text-muted-foreground mb-3">Overall ATS Score</div>
                <div className="relative w-20 h-20 mx-auto mb-3">
                  <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
                    <circle cx="40" cy="40" r="34" fill="none" stroke="hsl(var(--border))" strokeWidth="8" />
                    <circle
                      cx="40" cy="40" r="34" fill="none"
                      stroke="#f59e0b" strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 34 * 0.87} ${2 * Math.PI * 34}`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display font-bold text-xl text-amber-400">87</span>
                  </div>
                </div>
                <div className="text-center text-xs text-green-400 font-medium">Excellent ↑12</div>
              </div>

              {/* Suggestions */}
              <div className="glass-card rounded-xl p-4 text-left md:col-span-2">
                <div className="text-xs text-muted-foreground mb-3">Top Suggestions</div>
                <div className="space-y-2">
                  {[
                    { c: "bg-red-500/20 text-red-400", p: "High", t: "Add quantified achievements" },
                    { c: "bg-amber-500/20 text-amber-400", p: "Med", t: "Include relevant keywords" },
                    { c: "bg-blue-500/20 text-blue-400", p: "Low", t: "Improve formatting consistency" },
                  ].map((s, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${s.c}`}>{s.p}</span>
                      <span className="text-xs text-foreground/80">{s.t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Glow */}
          <div className="absolute inset-0 bg-gradient-to-t from-amber-500/5 to-transparent rounded-2xl pointer-events-none" />
          <div className="absolute -inset-1 bg-amber-500/5 rounded-3xl blur-2xl -z-10" />
        </motion.div>
      </div>
    </section>
  );
}
