// src/app/api/analyze/route.ts
// Upload, parse, and AI-analyze a resume

import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { parseFile, validateFile } from "@/lib/file-parser";
import { analyzeResumeWithAI } from "@/lib/openai";

export async function POST(req: NextRequest) {
  try {
    // Auth check
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }
    const userId = (session.user as any).id;

    // Parse multipart form
    const formData = await req.formData();
    const file = formData.get("resume") as File | null;

    if (!file) {
      return NextResponse.json({ success: false, error: "No file uploaded" }, { status: 400 });
    }

    // Validate file
    const validation = validateFile(file.name, file.type, file.size);
    if (!validation.valid) {
      return NextResponse.json({ success: false, error: validation.error }, { status: 400 });
    }

    // Convert to buffer and extract text
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const rawText = await parseFile(buffer, file.type, file.name);

    if (!rawText || rawText.trim().length < 50) {
      return NextResponse.json(
        { success: false, error: "Could not extract sufficient text from the file. Please ensure the document is not scanned/image-based." },
        { status: 400 }
      );
    }

    // Save resume to DB
    const resume = await prisma.resume.create({
      data: {
        userId,
        fileName: file.name,
        fileSize: file.size,
        mimeType: file.type,
        rawText,
      },
    });

    // Run AI analysis
    const aiResult = await analyzeResumeWithAI(rawText);

    // Save analysis to DB
    const analysis = await prisma.analysis.create({
      data: {
        resumeId: resume.id,
        overallScore: aiResult.overallScore,
        atsScore: aiResult.atsScore,
        keywordsScore: aiResult.keywordsScore,
        formattingScore: aiResult.formattingScore,
        experienceScore: aiResult.experienceScore,
        strengths: aiResult.strengths,
        weaknesses: aiResult.weaknesses,
        suggestions: aiResult.suggestions,
        keywords: aiResult.keywords,
        summary: aiResult.summary,
        scoreExplanation: aiResult.scoreExplanation,
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        resumeId: resume.id,
        analysis: {
          id: analysis.id,
          ...aiResult,
          createdAt: analysis.createdAt,
        },
      },
    });
  } catch (error: any) {
    console.error("Analyze API error:", error);

    if (error.message?.includes("parse")) {
      return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }

    return NextResponse.json(
      { success: false, error: "Analysis failed. Please try again." },
      { status: 500 }
    );
  }
}

// GET: fetch user's resume analyses
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }
    const userId = (session.user as any).id;

    const resumes = await prisma.resume.findMany({
      where: { userId },
      include: {
        analyses: {
          orderBy: { createdAt: "desc" },
          take: 1,
        },
      },
      orderBy: { createdAt: "desc" },
      take: 20,
    });

    return NextResponse.json({ success: true, data: resumes });
  } catch (error) {
    console.error("GET analyses error:", error);
    return NextResponse.json({ success: false, error: "Failed to fetch analyses" }, { status: 500 });
  }
}
