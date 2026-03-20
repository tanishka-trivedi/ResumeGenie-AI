"use client";
// src/components/landing/features.tsx

import { motion } from "framer-motion";
import { ScanSearch, FileText, MessageSquare, Briefcase, TrendingUp, Shield } from "lucide-react";

const features = [
  {
    icon: ScanSearch,
    title: "ATS Resume Analyzer",
    description:
      "Deep-scan your resume against 50+ ATS criteria. Get a detailed score, keyword gaps, and actionable fixes before you even apply.",
    color: "from-amber-500/20 to-amber-600/5",
    border: "border-amber-500/20",
    iconColor: "text-amber-400",
    badge: "Most Popular",
  },
  {
    icon: TrendingUp,
    title: "Resume Scoring Engine",
    description:
      "100-point scoring across ATS compatibility, keywords, formatting, and experience quality. Know exactly where you stand.",
    color: "from-teal-500/20 to-teal-600/5",
    border: "border-teal-500/20",
    iconColor: "text-teal-400",
  },
  {
    icon: FileText,
    title: "Cover Letter Generator",
    description:
      "Generate tailored, human-sounding cover letters matched to the specific role and company. Editable, downloadable, ready to send.",
    color: "from-blue-500/20 to-blue-600/5",
    border: "border-blue-500/20",
    iconColor: "text-blue-400",
  },
  {
    icon: MessageSquare,
    title: "AI Career Coach",
    description:
      "Chat with your personal career advisor 24/7. Get interview prep, career guidance, salary negotiation tips, and more.",
    color: "from-purple-500/20 to-purple-600/5",
    border: "border-purple-500/20",
    iconColor: "text-purple-400",
  },
  {
    icon: Briefcase,
    title: "Smart Job Matching",
    description:
      "AI matches your resume to relevant job openings with match scores and skill gap analysis for each opportunity.",
    color: "from-rose-500/20 to-rose-600/5",
    border: "border-rose-500/20",
    iconColor: "text-rose-400",
  },
  {
    icon: Shield,
    title: "Privacy First",
    description:
      "Your resume data is encrypted, never sold, and you can delete it anytime. We take your career data as seriously as you do.",
    color: "from-green-500/20 to-green-600/5",
    border: "border-green-500/20",
    iconColor: "text-green-400",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function LandingFeatures() {
  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted text-muted-foreground text-xs font-medium mb-4">
            Everything you need
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Your complete career
            <br />
            <span className="text-gradient-gold">toolkit</span>
          </h2>
          <p className="max-w-xl mx-auto text-muted-foreground text-lg">
            Six powerful AI-driven tools working together to help you stand out and get hired faster.
          </p>
        </motion.div>

        {/* Feature grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={cardVariants}
                className={`relative group glass-card rounded-2xl p-6 border ${feature.border} hover:border-opacity-50 transition-all duration-300 hover:-translate-y-1`}
              >
                {/* Background gradient */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                <div className="relative">
                  {feature.badge && (
                    <span className="absolute -top-2 right-0 px-2 py-0.5 text-[10px] font-semibold bg-amber-500/20 text-amber-400 rounded-full border border-amber-500/30">
                      {feature.badge}
                    </span>
                  )}

                  <div className={`w-10 h-10 rounded-xl bg-muted flex items-center justify-center mb-4 ${iconColor(feature.iconColor)}`}>
                    <Icon className={`w-5 h-5 ${feature.iconColor}`} />
                  </div>

                  <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

function iconColor(textColor: string): string {
  return textColor
    .replace("text-amber-400", "bg-amber-400/10")
    .replace("text-teal-400", "bg-teal-400/10")
    .replace("text-blue-400", "bg-blue-400/10")
    .replace("text-purple-400", "bg-purple-400/10")
    .replace("text-rose-400", "bg-rose-400/10")
    .replace("text-green-400", "bg-green-400/10");
}
