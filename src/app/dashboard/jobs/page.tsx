"use client";
// src/app/dashboard/jobs/page.tsx — Job Matching
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { Briefcase, MapPin, DollarSign, Zap, RefreshCw, ExternalLink, Sparkles, Upload } from "lucide-react";
import { cn, getScoreColor, getScoreRingColor } from "@/lib/utils";
import type { JobMatch } from "@/types";
import Link from "next/link";

function MatchBadge({ score }: { score: number }) {
  const color = getScoreRingColor(score);
  return (
    <div className="flex items-center gap-1.5">
      <div className="w-8 h-8 relative">
        <svg width="32" height="32" viewBox="0 0 36 36" className="-rotate-90">
          <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
          <circle cx="18" cy="18" r="15" fill="none" stroke={color} strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 15}`}
            strokeDashoffset={`${2 * Math.PI * 15 * (1 - score / 100)}`}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold font-mono" style={{ color }}>{score}</span>
      </div>
      <span className="text-xs text-muted-foreground">match</span>
    </div>
  );
}

export default function JobsPage() {
  const [jobs, setJobs] = useState<JobMatch[]>([]);
  const [loading, setLoading] = useState(false);
  const [resumes, setResumes] = useState<any[]>([]);
  const [selectedResume, setSelectedResume] = useState("");

  useEffect(() => {
    fetch("/api/analyze").then(r => r.json()).then(d => {
      if (d.success) {
        setResumes(d.data);
        if (d.data[0]) setSelectedResume(d.data[0].id);
      }
    });
    fetch("/api/jobs").then(r => r.json()).then(d => { if (d.success) setJobs(d.data); });
  }, []);

  const handleMatch = async () => {
    if (!selectedResume) { toast.error("Please select a resume"); return; }
    setLoading(true);
    try {
      const res = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeId: selectedResume }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error);
      setJobs(data.data);
      toast.success(`Found ${data.data.length} matching jobs!`);
    } catch (err: any) {
      toast.error(err.message);
    } finally { setLoading(false); }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold">Job Matching</h1>
        <p className="text-muted-foreground text-sm mt-1">AI-powered job recommendations based on your resume</p>
      </div>

      {/* Controls */}
      <div className="glass-card rounded-2xl p-5 border border-white/8">
        <div className="flex flex-col sm:flex-row gap-3 items-end">
          <div className="flex-1">
            <label className="block text-xs text-muted-foreground mb-1.5">Select Resume</label>
            {resumes.length === 0 ? (
              <div className="flex items-center gap-2 text-sm text-muted-foreground py-2">
                <Upload className="w-4 h-4" />
                <span>No resumes uploaded yet. <Link href="/dashboard/analyzer" className="text-amber-400 hover:underline">Upload one first</Link></span>
              </div>
            ) : (
              <select
                value={selectedResume}
                onChange={(e) => setSelectedResume(e.target.value)}
                className="w-full bg-secondary border border-border rounded-xl px-3 py-2.5 text-sm outline-none focus:border-amber-500/50"
              >
                {resumes.map((r: any) => (
                  <option key={r.id} value={r.id}>{r.fileName}</option>
                ))}
              </select>
            )}
          </div>
          <button
            onClick={handleMatch}
            disabled={loading || !selectedResume || resumes.length === 0}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 text-amber-950 font-semibold text-sm hover:shadow-lg hover:shadow-amber-500/20 transition-all disabled:opacity-50 whitespace-nowrap"
          >
            {loading ? <><RefreshCw className="w-4 h-4 animate-spin" /> Matching...</> : <><Sparkles className="w-4 h-4" /> Find Jobs</>}
          </button>
        </div>
      </div>

      {/* Job cards */}
      <AnimatePresence>
        {jobs.length > 0 && (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">{jobs.length} job matches found</p>
            {jobs.map((job, i) => (
              <motion.div
                key={job.id || i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="glass-card rounded-2xl p-5 border border-white/8 hover:border-amber-500/20 transition-all group"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/5 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
                        <Briefcase className="w-5 h-5 text-blue-400" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-semibold">{job.jobTitle}</h3>
                          {(job as any).jobType && (
                            <span className="text-xs px-2 py-0.5 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/20">{(job as any).jobType}</span>
                          )}
                        </div>
                        <p className="text-amber-400 text-sm font-medium">{job.company}</p>
                        <div className="flex items-center gap-4 mt-1.5 text-xs text-muted-foreground">
                          {job.location && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{job.location}</span>}
                          {(job as any).salaryRange && <span className="flex items-center gap-1"><DollarSign className="w-3 h-3" />{(job as any).salaryRange}</span>}
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{job.description}</p>

                    {(job as any).whyMatch && (
                      <div className="mt-2 flex items-start gap-1.5 text-xs text-teal-400">
                        <Zap className="w-3 h-3 flex-shrink-0 mt-0.5" />
                        <span>{(job as any).whyMatch}</span>
                      </div>
                    )}

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {job.skills.map((skill: string) => (
                        <span key={skill} className="text-xs px-2 py-1 rounded-lg bg-white/5 border border-white/8 text-muted-foreground">{skill}</span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-3">
                    <MatchBadge score={job.matchScore} />
                    {job.url && (
                      <a href={job.url} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs text-amber-400 hover:underline"
                      >
                        Apply <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {jobs.length === 0 && !loading && (
        <div className="glass-card rounded-2xl p-12 border border-white/5 flex flex-col items-center text-center">
          <Briefcase className="w-12 h-12 text-muted-foreground opacity-30 mb-3" />
          <p className="text-muted-foreground text-sm">Upload a resume and click "Find Jobs" to discover matching opportunities</p>
        </div>
      )}
    </div>
  );
}
