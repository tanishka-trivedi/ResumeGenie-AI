// src/app/api/jobs/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { matchJobsWithAI } from "@/lib/openai";

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    const userId = (session.user as any).id;
    const { resumeId } = await req.json();
    if (!resumeId) return NextResponse.json({ success: false, error: "resumeId required" }, { status: 400 });
    const resume = await prisma.resume.findFirst({ where: { id: resumeId, userId } });
    if (!resume) return NextResponse.json({ success: false, error: "Resume not found" }, { status: 404 });
    const jobs = await matchJobsWithAI(resume.rawText);
    return NextResponse.json({ success: true, data: jobs });
  } catch (error) {
    console.error("Jobs API error:", error);
    return NextResponse.json({ success: false, error: "Job matching failed" }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    const userId = (session.user as any).id;
    const jobs = await prisma.jobMatch.findMany({ where: { userId }, orderBy: { matchScore: "desc" }, take: 20 });
    return NextResponse.json({ success: true, data: jobs });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch jobs" }, { status: 500 });
  }
}
