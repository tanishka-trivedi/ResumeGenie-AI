"use client";
// src/components/landing/testimonials.tsx

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Software Engineer → Senior SWE at Google",
    avatar: "PS",
    content:
      "Resume Genie's ATS analyzer caught 12 critical issues my resume had. After fixing them, I got callbacks from 4 FAANG companies in one week. This tool is genuinely game-changing.",
    rating: 5,
    color: "bg-amber-500",
  },
  {
    name: "Marcus Johnson",
    role: "Marketing Manager → Director at Spotify",
    avatar: "MJ",
    content:
      "The AI career coach helped me prep for every interview question I got. The cover letter generator saved me hours per application. Got my dream job in 6 weeks flat.",
    rating: 5,
    color: "bg-teal-500",
  },
  {
    name: "Elena Vasquez",
    role: "Data Analyst → Lead Analyst at Netflix",
    avatar: "EV",
    content:
      "I was skeptical at first, but the resume score went from 52 to 89 after following the suggestions. The job matching feature found roles I hadn't even considered. Highly recommend.",
    rating: 5,
    color: "bg-purple-500",
  },
];

export function LandingTestimonials() {
  return (
    <section id="testimonials" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Real people,{" "}
            <span className="text-gradient-gold">real results</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Join thousands who landed their dream roles using Resume Genie.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="glass-card rounded-2xl p-6 border border-border hover:border-amber-500/20 transition-colors"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-sm text-foreground/80 leading-relaxed mb-6">"{t.content}"</p>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-sm font-bold text-white`}>
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
