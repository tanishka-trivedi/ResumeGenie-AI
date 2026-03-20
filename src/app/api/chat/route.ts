// src/app/api/chat/route.ts
// Streaming AI Career Coach chat

import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { streamCareerCoachResponse } from "@/lib/openai";

// POST: Send message and get streaming response
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }
    const userId = (session.user as any).id;

    const { message, sessionId, resumeId } = await req.json();

    if (!message?.trim()) {
      return NextResponse.json({ success: false, error: "Message is required" }, { status: 400 });
    }

    // Get or create chat session
    let resumeContext: string | undefined;
    let chatSession;
    if (sessionId) {
      chatSession = await prisma.chatSession.findFirst({
        where: { id: sessionId, userId },
        include: { messages: { orderBy: { createdAt: "asc" } } },
      });
      // Get resume context from session context field
      resumeContext = chatSession?.context || undefined;
    }

    if (!chatSession) {
      // Get resume context if resumeId provided
      if (resumeId) {
        const resume = await prisma.resume.findFirst({ where: { id: resumeId, userId } });
        resumeContext = resume?.rawText;
      }

      chatSession = await prisma.chatSession.create({
        data: {
          userId,
          title: message.slice(0, 50) + (message.length > 50 ? "..." : ""),
          context: resumeContext,
        },
        include: { messages: true },
      });
    }

    // Format conversation history
    const conversationHistory = (chatSession.messages || []).map((m) => ({
      role: m.role as "user" | "assistant",
      content: m.content,
    }));

    // Save user message
    await prisma.chatMessage.create({
      data: { sessionId: chatSession.id, role: "user", content: message },
    });

    // Stream AI response
    const stream = await streamCareerCoachResponse(message, conversationHistory, resumeContext);

    // Collect full response for DB storage
    let fullResponse = "";

    const readable = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder();

        try {
          for await (const chunk of stream) {
            const delta = chunk.choices[0]?.delta?.content || "";
            if (delta) {
              fullResponse += delta;
              controller.enqueue(encoder.encode(`data: ${JSON.stringify({ content: delta, sessionId: chatSession.id })}\n\n`));
            }
          }

          // Save assistant response to DB
          await prisma.chatMessage.create({
            data: { sessionId: chatSession.id, role: "assistant", content: fullResponse },
          });

          // Update session title if first message
          if (conversationHistory.length === 0) {
            await prisma.chatSession.update({
              where: { id: chatSession.id },
              data: { title: message.slice(0, 60) + (message.length > 60 ? "..." : "") },
            });
          }

          controller.enqueue(encoder.encode(`data: [DONE]\n\n`));
          controller.close();
        } catch (err) {
          console.error("Stream error:", err);
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ error: "Stream error" })}\n\n`));
          controller.close();
        }
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
        "X-Session-Id": chatSession.id,
      },
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json({ success: false, error: "Chat service unavailable" }, { status: 500 });
  }
}

// GET: Fetch chat sessions
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }
    const userId = (session.user as any).id;

    const url = new URL(req.url);
    const sessionId = url.searchParams.get("sessionId");

    if (sessionId) {
      const chatSession = await prisma.chatSession.findFirst({
        where: { id: sessionId, userId },
        include: { messages: { orderBy: { createdAt: "asc" } } },
      });
      return NextResponse.json({ success: true, data: chatSession });
    }

    const sessions = await prisma.chatSession.findMany({
      where: { userId },
      include: {
        messages: { orderBy: { createdAt: "desc" }, take: 1 },
        _count: { select: { messages: true } },
      },
      orderBy: { updatedAt: "desc" },
      take: 20,
    });

    return NextResponse.json({ success: true, data: sessions });
  } catch (error) {
    console.error("GET chat sessions error:", error);
    return NextResponse.json({ success: false, error: "Failed to fetch sessions" }, { status: 500 });
  }
}
