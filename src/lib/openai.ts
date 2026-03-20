// src/lib/openai.ts
// OpenAI client abstraction + prompt templates

import OpenAI from "openai";

// Singleton OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default openai;

// ─── Model config ────────────────────────────────────────────
export const AI_MODEL = process.env.OPENAI_MODEL || "gpt-4o-mini";
export const MAX_TOKENS = 2000;

// ─── Prompt Templates ────────────────────────────────────────

export const PROMPTS = {
  analyzeResume: (resumeText: string) => `
You are an expert ATS (Applicant Tracking System) specialist and career coach with 15+ years of experience reviewing resumes for Fortune 500 companies.

Analyze the following resume thoroughly and return a detailed JSON analysis.

RESUME TEXT:
"""
${resumeText}
"""

Return ONLY valid JSON (no markdown, no extra text) with this exact structure:
{
  "overallScore": <integer 0-100>,
  "atsScore": <integer 0-100>,
  "keywordsScore": <integer 0-100>,
  "formattingScore": <integer 0-100>,
  "experienceScore": <integer 0-100>,
  "summary": "<2-3 sentence executive summary of the resume>",
  "strengths": [
    "<specific strength 1>",
    "<specific strength 2>",
    "<specific strength 3>",
    "<specific strength 4>"
  ],
  "weaknesses": [
    "<specific weakness 1>",
    "<specific weakness 2>",
    "<specific weakness 3>"
  ],
  "suggestions": [
    {
      "priority": "high",
      "category": "keywords",
      "title": "<short title>",
      "description": "<actionable suggestion>"
    },
    {
      "priority": "high",
      "category": "formatting",
      "title": "<short title>",
      "description": "<actionable suggestion>"
    },
    {
      "priority": "medium",
      "category": "content",
      "title": "<short title>",
      "description": "<actionable suggestion>"
    },
    {
      "priority": "medium",
      "category": "experience",
      "title": "<short title>",
      "description": "<actionable suggestion>"
    },
    {
      "priority": "low",
      "category": "skills",
      "title": "<short title>",
      "description": "<actionable suggestion>"
    }
  ],
  "keywords": {
    "found": ["<keyword1>", "<keyword2>", "<keyword3>", "<keyword4>", "<keyword5>"],
    "missing": ["<missing1>", "<missing2>", "<missing3>", "<missing4>", "<missing5>"]
  },
  "scoreExplanation": {
    "overall": "<why this overall score>",
    "ats": "<why this ATS score>",
    "keywords": "<why this keywords score>",
    "formatting": "<why this formatting score>",
    "experience": "<why this experience score>"
  }
}

Be specific, actionable, and constructive. Base scores on real ATS criteria.
`,

  generateCoverLetter: (
    resumeText: string,
    jobRole: string,
    company: string,
    jobDescription: string,
    tone: string
  ) => `
You are an elite career consultant and professional writer who has helped thousands of candidates land their dream jobs.

Write a compelling, personalized cover letter for this application.

RESUME:
"""
${resumeText}
"""

JOB DETAILS:
- Role: ${jobRole}
- Company: ${company}
- Job Description: ${jobDescription || "Not provided"}
- Tone: ${tone}

REQUIREMENTS:
- 3-4 paragraphs, ~300-400 words
- Opening: Hook that shows genuine enthusiasm and knowledge of the company
- Body: Highlight 2-3 specific achievements from the resume that directly match the role
- Use quantifiable metrics where possible
- Closing: Strong call-to-action
- Tone should be ${tone} — avoid clichés like "I am writing to apply for..."
- Do NOT include [Your Name], [Date], [Address] placeholders — write only the letter body
- Make it sound human and specific, not template-like

Return ONLY the cover letter text, nothing else.
`,

  careerCoach: (
    userMessage: string,
    conversationHistory: Array<{ role: string; content: string }>,
    resumeContext?: string
  ) => {
    const systemPrompt = `You are Resume Genie's AI Career Coach — an expert career advisor, interview strategist, and professional development mentor with expertise across all industries.

${resumeContext ? `CANDIDATE'S RESUME CONTEXT:\n"""\n${resumeContext.slice(0, 2000)}\n"""\n` : ""}

Your capabilities:
- Resume review and optimization advice
- Interview preparation and mock Q&A
- Career path guidance and strategy
- Salary negotiation tactics
- LinkedIn profile optimization
- Job search strategy
- Industry insights and trends
- Soft skills development

Communication style:
- Warm, encouraging, and direct
- Use specific examples and actionable steps
- Format responses with clear structure when helpful
- Be concise but thorough
- Use numbered lists for steps, bullet points for options
- Celebrate wins and reframe challenges positively

Always personalize advice based on the candidate's resume if provided.`;

    return { systemPrompt, conversationHistory };
  },

  matchJobs: (resumeText: string) => `
You are an expert job placement specialist. Analyze this resume and suggest 5 highly relevant job positions.

RESUME:
"""
${resumeText}
"""

Return ONLY valid JSON array:
[
  {
    "jobTitle": "<specific job title>",
    "company": "<realistic company name>",
    "location": "<city, state or Remote>",
    "matchScore": <integer 60-98>,
    "description": "<2-3 sentence job description>",
    "skills": ["<skill1>", "<skill2>", "<skill3>", "<skill4>"],
    "salaryRange": "<e.g. $80,000 - $110,000>",
    "jobType": "<Full-time | Remote | Hybrid>",
    "whyMatch": "<1 sentence explaining why this is a good match>"
  }
]

Base suggestions on the candidate's actual skills, experience level, and career trajectory. Make company names realistic but fictional variations.
`,
};

// ─── API helpers ──────────────────────────────────────────────

export async function analyzeResumeWithAI(resumeText: string) {
  const completion = await openai.chat.completions.create({
    model: AI_MODEL,
    messages: [
      { role: "user", content: PROMPTS.analyzeResume(resumeText) },
    ],
    temperature: 0.3,
    max_tokens: MAX_TOKENS,
    response_format: { type: "json_object" },
  });

  const content = completion.choices[0]?.message?.content;
  if (!content) throw new Error("No response from AI");

  return JSON.parse(content);
}

export async function generateCoverLetterWithAI(
  resumeText: string,
  jobRole: string,
  company: string,
  jobDescription: string,
  tone: string = "professional"
) {
  const completion = await openai.chat.completions.create({
    model: AI_MODEL,
    messages: [
      {
        role: "user",
        content: PROMPTS.generateCoverLetter(resumeText, jobRole, company, jobDescription, tone),
      },
    ],
    temperature: 0.7,
    max_tokens: MAX_TOKENS,
  });

  return completion.choices[0]?.message?.content || "";
}

export async function streamCareerCoachResponse(
  userMessage: string,
  conversationHistory: Array<{ role: "user" | "assistant"; content: string }>,
  resumeContext?: string
) {
  const { systemPrompt } = PROMPTS.careerCoach(userMessage, conversationHistory, resumeContext);

  const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
    { role: "system", content: systemPrompt },
    ...conversationHistory.slice(-10), // last 10 messages for context
    { role: "user", content: userMessage },
  ];

  return await openai.chat.completions.create({
    model: AI_MODEL,
    messages,
    temperature: 0.8,
    max_tokens: 1000,
    stream: true,
  });
}

export async function matchJobsWithAI(resumeText: string) {
  const completion = await openai.chat.completions.create({
    model: AI_MODEL,
    messages: [
      { role: "user", content: PROMPTS.matchJobs(resumeText) },
    ],
    temperature: 0.5,
    max_tokens: MAX_TOKENS,
    response_format: { type: "json_object" },
  });

  const content = completion.choices[0]?.message?.content;
  if (!content) throw new Error("No response from AI");

  // The model wraps it in an object sometimes
  const parsed = JSON.parse(content);
  return Array.isArray(parsed) ? parsed : parsed.jobs || parsed.results || [];
}
