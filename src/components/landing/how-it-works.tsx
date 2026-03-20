"use client";
// src/components/landing/how-it-works.tsx

import { motion } from "framer-motion";
import { Upload, Cpu, Download } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: Upload,
    title: "Upload your resume",
    description: "Drop your PDF or DOCX file. Our parser extracts every detail accurately.",
    color: "text-amber-400",
  },
  {
    step: "02",
    icon: Cpu,
    title: "AI analyzes everything",
    description: "GPT-4o scans for ATS compatibility, keywords, formatting, and content quality.",
    color: "text-teal-400",
  },
  {
    step: "03",
    icon: Download,
    title: "Get your action plan",
    description: "Receive a detailed score, specific improvements, and generated cover letters.",
    color: "text-purple-400",
  },
];

export function LandingHowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-500/3 to-transparent" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Up and running in{" "}
            <span className="text-gradient-gold">3 minutes</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            No complicated setup. Just upload and let AI do the heavy lifting.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-16 left-1/3 right-1/3 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="text-center"
              >
                <div className="relative inline-flex mb-6">
                  <div className="w-16 h-16 rounded-2xl glass-card border border-border flex items-center justify-center">
                    <Icon className={`w-7 h-7 ${step.color}`} />
                  </div>
                  <div className={`absolute -top-2 -right-2 w-6 h-6 rounded-full bg-background border border-border flex items-center justify-center text-[10px] font-bold ${step.color}`}>
                    {i + 1}
                  </div>
                </div>
                <h3 className="font-display font-semibold text-xl mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
