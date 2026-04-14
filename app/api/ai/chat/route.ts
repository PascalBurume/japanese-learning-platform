import { getAuthUser } from "@/lib/supabase-server";
import { getOpenAI, OPENAI_MODEL } from "@/lib/openai";
import { prisma } from "@/lib/prisma";
import { TUTOR_SYSTEM } from "@/lib/prompts";

// POST /api/ai/chat — streaming AI tutor response via OpenAI
export async function POST(req: Request) {
  const user = await getAuthUser();
  if (!user) {
    return new Response("Unauthorized", { status: 401 });
  }

  const { messages, lessonId } = await req.json();

  if (!Array.isArray(messages) || messages.length === 0) {
    return new Response("messages array is required", { status: 400 });
  }

  const lastMessage = messages[messages.length - 1];

  // Persist the user's message
  await prisma.chatMessage.create({
    data: {
      userId: user.id,
      role: "user",
      content: lastMessage.content,
      lessonId: lessonId ?? null,
    },
  });

  // Stream the response from OpenAI
  const stream = await getOpenAI().chat.completions.create({
    model: OPENAI_MODEL,
    max_tokens: 1024,
    stream: true,
    messages: [
      { role: "system", content: TUTOR_SYSTEM },
      ...messages.map((m: { role: string; content: string }) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      })),
    ],
  });

  const encoder = new TextEncoder();
  let fullResponse = "";

  const readable = new ReadableStream({
    async start(controller) {
      try {
        for await (const chunk of stream) {
          const text = chunk.choices[0]?.delta?.content ?? "";
          if (text) {
            fullResponse += text;
            controller.enqueue(encoder.encode(text));
          }
        }

        // Persist the assistant's full response after streaming completes
        await prisma.chatMessage.create({
          data: {
            userId: user.id,
            role: "assistant",
            content: fullResponse,
            lessonId: lessonId ?? null,
          },
        });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(readable, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
