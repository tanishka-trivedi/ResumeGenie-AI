// src/types/index.ts
// Shared TypeScript types

export interface AnalysisResult {
  id?: string;
  overallScore: number;
  atsScore: number;
  keywordsScore: number;
  formattingScore: number;
  experienceScore: number;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  suggestions: Suggestion[];
  keywords: {
    found: string[];
    missing: string[];
  };
  scoreExplanation: {
    overall: string;
    ats: string;
    keywords: string;
    formatting: string;
    experience: string;
  };
  createdAt?: string;
}

export interface Suggestion {
  priority: "high" | "medium" | "low";
  category: "keywords" | "formatting" | "content" | "experience" | "skills";
  title: string;
  description: string;
}

export interface Resume {
  id: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  rawText: string;
  createdAt: string;
  analyses?: AnalysisResult[];
}

export interface CoverLetter {
  id: string;
  jobRole: string;
  company: string;
  content: string;
  tone: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: string;
}

export interface JobMatch {
  id?: string;
  jobTitle: string;
  company: string;
  location: string;
  matchScore: number;
  description: string;
  skills: string[];
  salaryRange?: string;
  jobType?: string;
  whyMatch?: string;
  url?: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export type CoverLetterTone = "professional" | "enthusiastic" | "conversational" | "formal";

export const COVER_LETTER_TONES: { value: CoverLetterTone; label: string; desc: string }[] = [
  { value: "professional", label: "Professional", desc: "Polished and formal" },
  { value: "enthusiastic", label: "Enthusiastic", desc: "Energetic and passionate" },
  { value: "conversational", label: "Conversational", desc: "Warm and approachable" },
  { value: "formal", label: "Formal", desc: "Traditional and structured" },
];
