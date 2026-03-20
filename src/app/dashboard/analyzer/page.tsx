"use client";
// src/app/dashboard/analyzer/page.tsx — Resume Analyzer
import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import {
  Upload, FileText, X, CheckCircle, XCircle, AlertCircle,
  Lightbulb, TrendingUp, Target, RefreshCw, ChevronRight,
} from "lucide-react";
import { cn, formatFileSize, getScoreColor, getScoreLabel, getScoreRingColor } from "@/lib/utils";
import type { AnalysisResult } from "@/types";

const PRIORITY_COLORS = {
  high: { bg: "bg-red-500/10", text: "text-red-400", border: "border-red-500/20", dot: "bg-red-400" },
  medium: { bg: "bg-amber-500/10", text: "text-amber-400", border: "border-amber-500/20", dot: "bg-amber-400" },
  low: { bg: "bg-blue-500/10", text: "text-blue-400", border: "border-blue-500/20", dot: "bg-blue-400" },
};

function ScoreRing({ score, size = 120, label }: { score: number; size?: number; label: string }) {
  const r = 45;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  const color = getScoreRingColor(score);

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox="0 0 100 100" className="-rotate-90">
          <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
          <circle
            cx="50" cy="50" r={r} fill="none"
            stroke={color} strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={offset}
            className="score-ring"
            style={{ filter: `drop-shadow(0 0 6px ${color}80)` }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-display font-bold font-mono" style={{ color }}>{score}</span>
        </div>
      </div>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}

export default function AnalyzerPage() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [activeTab, setActiveTab] = useState<"overview" | "suggestions" | "keywords">("overview");

  const onDrop = useCallback((accepted: File[]) => {
    if (accepted[0]) setFile(accepted[0]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"], "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"], "application/msword": [".doc"] },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024,
    onDropRejected: (files) => toast.error(files[0]?.errors[0]?.message || "File rejected"),
  });

  const handleAnalyze = async () => {
    if (!file) return;
    setLoading(true);
    setAnalysis(null);
    try {
      const fd = new FormData();
      fd.append("resume", file);
      const res = await fetch("/api/analyze", { method: "POST", body: fd });
      const data = await res.json();
      if (!data.success) throw new Error(data.error);
      setAnalysis(data.data.analysis);
      toast.success("Analysis complete!");
    } catch (err: any) {
      toast.error(err.message || "Analysis failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold">Resume Analyzer</h1>
        <p className="text-muted-foreground text-sm mt-1">Upload your resume for an instant ATS analysis and AI feedback</p>
      </div>

      {/* Upload area */}
      {!analysis && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div
            {...getRootProps()}
            className={cn(
              "border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all",
              isDragActive ? "dropzone-active" : "border-border hover:border-amber-500/30 hover:bg-white/2"
            )}
          >
            <input {...getInputProps()} />
            <Upload className={cn("w-12 h-12 mx-auto mb-4 transition-colors", isDragActive ? "text-amber-400" : "text-muted-foreground")} />
            {file ? (
              <div>
                <p className="font-semibold text-amber-400">{file.name}</p>
                <p className="text-sm text-muted-foreground mt-1">{formatFileSize(file.size)}</p>
              </div>
            ) : (
              <div>
                <p className="font-semibold mb-1">Drop your resume here, or click to browse</p>
                <p className="text-sm text-muted-foreground">PDF, DOCX up to 10MB</p>
              </div>
            )}
          </div>

          <div className="flex gap-3 mt-4">
            {file && (
              <button onClick={() => setFile(null)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border hover:bg-white/5 text-sm transition-all">
                <X className="w-4 h-4" /> Remove
              </button>
            )}
            <button
              onClick={handleAnalyze}
              disabled={!file || loading}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 text-amber-950 font-semibold text-sm hover:shadow-lg hover:shadow-amber-500/20 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Analyzing with AI...
                </>
              ) : (
                <>
                  <Target className="w-4 h-4" />
                  Analyze Resume
                </>
              )}
            </button>
          </div>
        </motion.div>
      )}

      {/* Analysis Results */}
      <AnimatePresence>
        {analysis && (
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
            {/* Action bar */}
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Analysis for <span className="text-foreground font-medium">{file?.name}</span></p>
              <button
                onClick={() => { setAnalysis(null); setFile(null); }}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border hover:bg-white/5 text-xs transition-all"
              >
                <Upload className="w-3.5 h-3.5" /> New Analysis
              </button>
            </div>

            {/* Score summary */}
            <div className="glass-card rounded-2xl p-6 border border-white/8">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="text-center">
                  <ScoreRing score={analysis.overallScore} size={140} label="Overall Score" />
                  <div className={cn("mt-2 text-sm font-semibold", getScoreColor(analysis.overallScore))}>
                    {getScoreLabel(analysis.overallScore)}
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{analysis.summary}</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { label: "ATS Score", score: analysis.atsScore },
                      { label: "Keywords", score: analysis.keywordsScore },
                      { label: "Formatting", score: analysis.formattingScore },
                      { label: "Experience", score: analysis.experienceScore },
                    ].map(({ label, score }) => (
                      <div key={label} className="text-center bg-white/3 rounded-xl p-3">
                        <div className={cn("text-2xl font-bold font-mono font-display", getScoreColor(score))}>{score}</div>
                        <div className="text-xs text-muted-foreground mt-1">{label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 p-1 bg-secondary rounded-xl w-fit">
              {(["overview", "suggestions", "keywords"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize",
                    activeTab === tab ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <AnimatePresence mode="wait">
              {activeTab === "overview" && (
                <motion.div key="overview" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}
                  className="grid md:grid-cols-2 gap-4"
                >
                  <div className="glass-card rounded-2xl p-5 border border-green-500/20">
                    <div className="flex items-center gap-2 mb-3">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      <span className="font-semibold text-sm">Strengths</span>
                    </div>
                    <ul className="space-y-2">
                      {analysis.strengths.map((s, i) => (
                        <li key={i} className="flex gap-2 text-sm text-muted-foreground">
                          <ChevronRight className="w-3.5 h-3.5 text-green-400 flex-shrink-0 mt-0.5" />{s}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="glass-card rounded-2xl p-5 border border-red-500/20">
                    <div className="flex items-center gap-2 mb-3">
                      <XCircle className="w-4 h-4 text-red-400" />
                      <span className="font-semibold text-sm">Areas to Improve</span>
                    </div>
                    <ul className="space-y-2">
                      {analysis.weaknesses.map((w, i) => (
                        <li key={i} className="flex gap-2 text-sm text-muted-foreground">
                          <ChevronRight className="w-3.5 h-3.5 text-red-400 flex-shrink-0 mt-0.5" />{w}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}

              {activeTab === "suggestions" && (
                <motion.div key="suggestions" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}
                  className="space-y-3"
                >
                  {analysis.suggestions.map((s, i) => {
                    const c = PRIORITY_COLORS[s.priority];
                    return (
                      <div key={i} className={cn("rounded-2xl p-4 border", c.bg, c.border)}>
                        <div className="flex items-start gap-3">
                          <div className={cn("w-2 h-2 rounded-full flex-shrink-0 mt-1.5", c.dot)} />
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-semibold text-sm">{s.title}</span>
                              <span className={cn("text-xs px-2 py-0.5 rounded-full", c.bg, c.text, c.border, "border")}>
                                {s.priority}
                              </span>
                              <span className="text-xs text-muted-foreground capitalize">{s.category}</span>
                            </div>
                            <p className="text-sm text-muted-foreground">{s.description}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              )}

              {activeTab === "keywords" && (
                <motion.div key="keywords" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}
                  className="grid md:grid-cols-2 gap-4"
                >
                  <div className="glass-card rounded-2xl p-5 border border-teal-500/20">
                    <div className="flex items-center gap-2 mb-3">
                      <CheckCircle className="w-4 h-4 text-teal-400" />
                      <span className="font-semibold text-sm">Keywords Found</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {analysis.keywords.found.map((k) => (
                        <span key={k} className="px-3 py-1 rounded-full bg-teal-500/15 text-teal-400 border border-teal-500/20 text-xs">{k}</span>
                      ))}
                    </div>
                  </div>
                  <div className="glass-card rounded-2xl p-5 border border-amber-500/20">
                    <div className="flex items-center gap-2 mb-3">
                      <AlertCircle className="w-4 h-4 text-amber-400" />
                      <span className="font-semibold text-sm">Missing Keywords</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {analysis.keywords.missing.map((k) => (
                        <span key={k} className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs">{k}</span>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground mt-3">Consider adding these keywords to improve ATS matching.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
