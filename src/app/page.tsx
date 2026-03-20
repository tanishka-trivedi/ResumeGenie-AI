"use client";
// src/app/page.tsx — Landing Page
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Sparkles, FileText, MessageSquare, Briefcase, Target,
  ArrowRight, CheckCircle, Star, Zap, Shield, TrendingUp,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] } }),
};

const features = [
  { icon: Target, title: "ATS Resume Analyzer", description: "Get a detailed breakdown of your resume's ATS compatibility with scores, keyword gaps, and formatting feedback.", color: "from-amber-500/20 to-amber-600/5", border: "border-amber-500/20", iconColor: "text-amber-400" },
  { icon: TrendingUp, title: "AI Resume Scoring", description: "Receive a comprehensive score out of 100 across 4 dimensions with specific, actionable improvement suggestions.", color: "from-teal-500/20 to-teal-600/5", border: "border-teal-500/20", iconColor: "text-teal-400" },
  { icon: FileText, title: "Cover Letter Generator", description: "Generate personalized, compelling cover letters tailored to any job role and company in seconds.", color: "from-violet-500/20 to-violet-600/5", border: "border-violet-500/20", iconColor: "text-violet-400" },
  { icon: MessageSquare, title: "AI Career Coach", description: "Chat with your personal AI career advisor for interview prep, career strategy, and resume improvement tips.", color: "from-rose-500/20 to-rose-600/5", border: "border-rose-500/20", iconColor: "text-rose-400" },
  { icon: Briefcase, title: "Job Matching", description: "Discover jobs that match your skills and experience with AI-calculated match scores.", color: "from-blue-500/20 to-blue-600/5", border: "border-blue-500/20", iconColor: "text-blue-400" },
  { icon: Sparkles, title: "Smart Suggestions", description: "Receive AI-curated keyword recommendations, power phrases, and industry-specific improvements.", color: "from-green-500/20 to-green-600/5", border: "border-green-500/20", iconColor: "text-green-400" },
];

const stats = [
  { value: "94%", label: "ATS Pass Rate" },
  { value: "3x", label: "More Interviews" },
  { value: "50K+", label: "Resumes Analyzed" },
  { value: "4.9★", label: "User Rating" },
];

const testimonials = [
  { name: "Sarah Chen", role: "Software Engineer at Google", text: "Resume Genie helped me understand exactly why I was getting ignored. After implementing the suggestions, I got 5 interview calls in one week.", avatar: "SC" },
  { name: "Marcus Williams", role: "Product Manager at Stripe", text: "The AI career coach is like having a mentor on demand. It helped me prep for behavioral interviews and negotiate a 40% salary increase.", avatar: "MW" },
  { name: "Priya Patel", role: "Data Scientist at Netflix", text: "The cover letter generator saved me hours. Each letter felt genuinely personalized, not template-generated. Landed my dream job!", avatar: "PP" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen overflow-hidden">
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 backdrop-blur-xl bg-background/80">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-amber-950" />
            </div>
            <span className="font-display font-bold text-lg">Resume Genie</span>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-3">
            <Link href="/auth/login" className="text-sm text-muted-foreground hover:text-foreground transition-colors px-4 py-2">Sign In</Link>
            <Link href="/auth/register" className="text-sm px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-amber-950 font-semibold transition-all hover:shadow-lg hover:shadow-amber-500/20">Get Started Free</Link>
          </motion.div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-24 px-6">
        <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-amber-500/5 blur-[120px] pointer-events-none" />
        <div className="max-w-5xl mx-auto text-center relative">
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-sm font-medium mb-8">
            <Zap className="w-3.5 h-3.5" /> Powered by GPT-4 — Your AI Career Suite
          </motion.div>
          <motion.h1 variants={fadeUp} initial="hidden" animate="show" custom={1} className="text-6xl md:text-8xl font-display font-bold leading-[1.05] mb-6">
            Land Your <span className="text-gradient-gold">Dream Job</span><br />Faster With AI
          </motion.h1>
          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={2} className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Analyze your resume against ATS systems, generate tailored cover letters, get coached by AI, and discover jobs that match your profile — all in one place.
          </motion.p>
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={3} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/auth/register" className="group flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 text-amber-950 font-bold text-lg hover:shadow-2xl hover:shadow-amber-500/30 transition-all hover:scale-105">
              Analyze My Resume Free <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="#features" className="flex items-center gap-2 px-8 py-4 rounded-xl border border-white/10 hover:border-white/20 text-muted-foreground hover:text-foreground transition-all">
              See How It Works
            </Link>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={4} className="mt-10 flex items-center justify-center gap-6 text-sm text-muted-foreground flex-wrap">
            {["No credit card required", "Results in 30 seconds", "100% private & secure"].map((t) => (
              <span key={t} className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-teal-400" /> {t}</span>
            ))}
          </motion.div>
        </div>

        {/* Mock score card */}
        <motion.div initial={{ opacity: 0, y: 60, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 0.5, duration: 0.8 }} className="max-w-2xl mx-auto mt-16">
          <div className="glass-card rounded-2xl p-6 border border-amber-500/10">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">ATS Analysis Complete</p>
                <p className="font-semibold text-sm">software_engineer_resume.pdf</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-display font-bold text-gradient-gold">87</div>
                <div className="text-xs text-green-400">Excellent</div>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {[{ label: "ATS", val: 92, color: "#22c55e" }, { label: "Keywords", val: 84, color: "#f59e0b" }, { label: "Format", val: 88, color: "#14b8a6" }, { label: "Experience", val: 85, color: "#a78bfa" }].map(({ label, val, color }) => (
                <div key={label} className="bg-white/3 rounded-xl p-3 text-center">
                  <div className="text-xl font-bold font-mono" style={{ color }}>{val}</div>
                  <div className="text-xs text-muted-foreground mt-1">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6 border-y border-white/5">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div key={stat.label} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i} className="text-center">
              <div className="text-4xl font-display font-bold text-gradient-gold mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Everything You Need to <span className="text-gradient-gold">Get Hired</span></h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">A complete AI-powered career toolkit that works around the clock to help you land the job you deserve.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div key={feature.title} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i * 0.05}>
                <Link href="/auth/register" className="block h-full">
                  <div className={`h-full p-6 rounded-2xl border ${feature.border} bg-gradient-to-br ${feature.color} glass-card-hover cursor-pointer`}>
                    <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-4 ${feature.iconColor}`}>
                      <feature.icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-semibold text-lg mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-white/[0.01]">
        <div className="max-w-6xl mx-auto">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold mb-4">Trusted by <span className="text-gradient-gold">50,000+</span> Job Seekers</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i * 0.1} className="glass-card rounded-2xl p-6 border border-white/5">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-amber-950 font-bold text-xs">{t.avatar}</div>
                  <div>
                    <p className="font-semibold text-sm">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="glass-card rounded-3xl p-12 border border-amber-500/15 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent pointer-events-none" />
            <Shield className="w-12 h-12 text-amber-400 mx-auto mb-6" />
            <h2 className="text-4xl font-display font-bold mb-4">Start Your Career Transformation Today</h2>
            <p className="text-muted-foreground mb-8">Join 50,000+ professionals who used Resume Genie to land their dream jobs. Free to start — no credit card required.</p>
            <Link href="/auth/register" className="inline-flex items-center gap-2 px-10 py-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 text-amber-950 font-bold text-lg hover:shadow-2xl hover:shadow-amber-500/30 transition-all hover:scale-105">
              <Sparkles className="w-5 h-5" /> Analyze My Resume — It's Free
            </Link>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-white/5 py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="font-semibold text-foreground">Resume Genie</span>
            <span>— AI-Powered Career Suite</span>
          </div>
          <p>© 2025 Resume Genie. Built with Next.js + OpenAI.</p>
        </div>
      </footer>
    </div>
  );
}
