// src/app/api/cover-letter/route.ts
// Generate and manage cover letters

import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { generateCoverLetterWithAI } from "@/lib/openai";
import { z } from "zod";

const generateSchema = z.object({
  resumeId: z.string().optional(),
  resumeText: z.string().min(50).optional(),
  jobRole: z.string().min(2).max(100),
  company: z.string().min(2).max(100),
  jobDescription: z.string().max(3000).optional().default(""),
  tone: z.enum(["professional", "enthusiastic", "conversational", "formal"]).default("professional"),
});

// POST: Generate cover letter
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }
    const userId = (session.user as any).id;

    const body = await req.json();
    const { resumeId, resumeText, jobRole, company, jobDescription, tone } =
      generateSchema.parse(body);

    // Get resume text
    let finalResumeText = resumeText || "";
    let resolvedResumeId = resumeId;

    if (resumeId) {
      const resume = await prisma.resume.findFirst({
        where: { id: resumeId, userId },
      });
      if (!resume) {
        return NextResponse.json({ success: false, error: "Resume not found" }, { status: 404 });
      }
      finalResumeText = resume.rawText;
    }

    if (!finalResumeText) {
      return NextResponse.json(
        { success: false, error: "Please provide resume text or select a saved resume" },
        { status: 400 }
      );
    }

    // Generate with AI
    const content = await generateCoverLetterWithAI(
      finalResumeText,
      jobRole,
      company,
      jobDescription || "",
      tone
    );

    // Save to DB
    const coverLetter = await prisma.coverLetter.create({
      data: {
        userId,
        resumeId: resolvedResumeId,
        jobRole,
        company,
        jobDesc: jobDescription,
        content,
        tone,
      },
    });

    return NextResponse.json({ success: true, data: coverLetter });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: error.errors[0].message }, { status: 400 });
    }
    console.error("Cover letter API error:", error);
    return NextResponse.json(
      { success: false, error: "Generation failed. Please try again." },
      { status: 500 }
    );
  }
}

// GET: Fetch user's cover letters
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }
    const userId = (session.user as any).id;

    const coverLetters = await prisma.coverLetter.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 20,
    });

    return NextResponse.json({ success: true, data: coverLetters });
  } catch (error) {
    console.error("GET cover letters error:", error);
    return NextResponse.json({ success: false, error: "Failed to fetch cover letters" }, { status: 500 });
  }
}

// PATCH: Update cover letter content
export async function PATCH(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }
    const userId = (session.user as any).id;

    const { id, content } = await req.json();
    if (!id || !content) {
      return NextResponse.json({ success: false, error: "Missing id or content" }, { status: 400 });
    }

    const updated = await prisma.coverLetter.updateMany({
      where: { id, userId },
      data: { content },
    });

    if (updated.count === 0) {
      return NextResponse.json({ success: false, error: "Cover letter not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Saved successfully" });
  } catch (error) {
    console.error("PATCH cover letter error:", error);
    return NextResponse.json({ success: false, error: "Save failed" }, { status: 500 });
  }
}
