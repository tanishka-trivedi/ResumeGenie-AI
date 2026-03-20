"use client";
// src/app/dashboard/cover-letter/page.tsx
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { Wand2, Copy, Download, RefreshCw, ChevronDown, FileText, Save } from "lucide-react";
import { cn } from "@/lib/utils";
import { COVER_LETTER_TONES } from "@/types";

export default function CoverLetterPage() {
  const [form, setForm] = useState({ jobRole: "", company: "", jobDescription: "", resumeText: "", tone: "professional" });
  const [loading, setLoading] = useState(false);
  const [letter, setLetter] = useState("");
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [savedLetters, setSavedLetters] = useState<any[]>([]);
  const [letterId, setLetterId] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/cover-letter").then(r => r.json()).then(d => { if (d.success) setSavedLetters(d.data); });
  }, []);

  const handleGenerate = async () => {
    if (!form.jobRole || !form.company || (!form.resumeText)) {
      toast.error("Please fill in Job Role, Company, and Resume Text"); return;
    }
    setLoading(true); setLetter(""); setSaved(false); setLetterId(null);
    try {
      const res = await fetch("/api/cover-letter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error);
      setLetter(data.data.content);
      setLetterId(data.data.id);
      toast.success("Cover letter generated!");
    } catch (err: any) {
      toast.error(err.message);
    } finally { setLoading(false); }
  };

  const handleSave = async () => {
    if (!letterId) return;
    try {
      const res = await fetch("/api/cover-letter", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: letterId, content: letter }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error);
      setSaved(true);
      toast.success("Saved!");
    } catch (err: any) {
      toast.error(err.message || "Failed to save");
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(letter);
      toast.success("Copied to clipboard");
    } catch {
      toast.error("Failed to copy to clipboard");
    }
  };

  const handleDownload = () => {
    const blob = new Blob([letter], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `cover-letter-${form.company.replace(/\s/g, "-")}.txt`;
    a.click(); URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold">Cover Letter Generator</h1>
        <p className="text-muted-foreground text-sm mt-1">Generate a personalized cover letter tailored to your target role</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Input form */}
        <div className="space-y-4">
          <div className="glass-card rounded-2xl p-5 border border-white/8 space-y-4">
            <h2 className="font-semibold text-sm">Job Details</h2>
            {[
              { key: "jobRole", label: "Job Role *", placeholder: "Senior Software Engineer" },
              { key: "company", label: "Company *", placeholder: "Google" },
            ].map(({ key, label, placeholder }) => (
              <div key={key}>
                <label className="block text-xs text-muted-foreground mb-1.5">{label}</label>
                <input
                  value={(form as any)[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  placeholder={placeholder}
                  className="w-full bg-secondary border border-border rounded-xl px-3 py-2.5 text-sm outline-none focus:border-amber-500/50 placeholder:text-muted-foreground/50"
                />
              </div>
            ))}

            <div>
              <label className="block text-xs text-muted-foreground mb-1.5">Job Description (optional but recommended)</label>
              <textarea
                value={form.jobDescription}
                onChange={(e) => setForm({ ...form, jobDescription: e.target.value })}
                placeholder="Paste the job description here for better personalization..."
                rows={3}
                className="w-full bg-secondary border border-border rounded-xl px-3 py-2.5 text-sm outline-none focus:border-amber-500/50 resize-none placeholder:text-muted-foreground/50"
              />
            </div>

            {/* Tone selector */}
            <div>
              <label className="block text-xs text-muted-foreground mb-1.5">Tone</label>
              <div className="grid grid-cols-2 gap-2">
                {COVER_LETTER_TONES.map((t) => (
                  <button
                    key={t.value}
                    onClick={() => setForm({ ...form, tone: t.value })}
                    className={cn(
                      "p-2.5 rounded-xl border text-left transition-all",
                      form.tone === t.value
                        ? "border-amber-500/50 bg-amber-500/10 text-amber-400"
                        : "border-border hover:border-white/20 text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <div className="text-xs font-medium">{t.label}</div>
                    <div className="text-xs opacity-70 mt-0.5">{t.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-white/8">
            <label className="block text-xs text-muted-foreground mb-1.5">Your Resume Text *</label>
            <textarea
              value={form.resumeText}
              onChange={(e) => setForm({ ...form, resumeText: e.target.value })}
              placeholder="Paste your resume text here..."
              rows={6}
              className="w-full bg-secondary border border-border rounded-xl px-3 py-2.5 text-sm outline-none focus:border-amber-500/50 resize-none placeholder:text-muted-foreground/50"
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 text-amber-950 font-semibold text-sm hover:shadow-lg hover:shadow-amber-500/20 transition-all disabled:opacity-50"
          >
            {loading ? <><RefreshCw className="w-4 h-4 animate-spin" /> Generating...</> : <><Wand2 className="w-4 h-4" /> Generate Cover Letter</>}
          </button>
        </div>

        {/* Output */}
        <div className="space-y-3">
          <AnimatePresence>
            {letter ? (
              <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="font-semibold text-sm">Generated Letter</h2>
                  <div className="flex gap-2">
                    <button onClick={handleCopy} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border hover:bg-white/5 text-xs transition-all">
                      <Copy className="w-3.5 h-3.5" /> Copy
                    </button>
                    <button onClick={handleDownload} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border hover:bg-white/5 text-xs transition-all">
                      <Download className="w-3.5 h-3.5" /> Download
                    </button>
                    <button onClick={handleSave} className={cn("flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all", saved ? "border border-green-500/30 bg-green-500/10 text-green-400" : "border border-border hover:bg-white/5")}>
                      <Save className="w-3.5 h-3.5" /> {saved ? "Saved" : "Save"}
                    </button>
                  </div>
                </div>
                <div className="glass-card rounded-2xl border border-white/8 overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-white/2">
                    <span className="text-xs text-muted-foreground">Cover Letter — {form.company}</span>
                    <button onClick={() => setEditing(!editing)} className="text-xs text-amber-400 hover:underline">
                      {editing ? "Preview" : "Edit"}
                    </button>
                  </div>
                  {editing ? (
                    <textarea
                      value={letter}
                      onChange={(e) => { setLetter(e.target.value); setSaved(false); }}
                      className="w-full p-5 text-sm bg-transparent outline-none resize-none leading-relaxed"
                      rows={20}
                    />
                  ) : (
                    <div className="p-5 text-sm leading-relaxed whitespace-pre-wrap text-foreground/90 max-h-[520px] overflow-y-auto">
                      {letter}
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="glass-card rounded-2xl p-10 border border-white/5 flex flex-col items-center justify-center text-center min-h-[400px]"
              >
                <FileText className="w-12 h-12 text-muted-foreground mb-3 opacity-40" />
                <p className="text-muted-foreground text-sm">Fill in the form and click Generate<br />to create your personalized cover letter</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
