import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/supabase-server";
import { getOpenAI, OPENAI_MODEL } from "@/lib/openai";
import { prisma } from "@/lib/prisma";
import { SPEAKING_SYSTEM } from "@/lib/prompts";

const MAX_AUDIO_SIZE_BYTES = 25 * 1024 * 1024; // 25 MB
const ALLOWED_MIME_TYPES = ["audio/webm", "audio/mp4", "audio/mpeg", "audio/wav", "audio/ogg"];

// POST /api/ai/speaking — accept audio + target phrase, return pronunciation feedback via OpenAI
// NOTE: Without Whisper, we use the browser Web Speech API for client-side transcription
// and just send the transcript text to OpenAI for feedback
export async function POST(req: Request) {
  const user = await getAuthUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { transcript, target } = body as { transcript: string; target: string };

  if (!transcript) {
    return NextResponse.json({ error: "transcript is required" }, { status: 400 });
  }

  // Get pronunciation + grammar feedback from OpenAI
  const message = await getOpenAI().chat.completions.create({
    model: OPENAI_MODEL,
    max_tokens: 512,
    messages: [
      { role: "system", content: SPEAKING_SYSTEM },
      {
        role: "user",
        content: [
          "TARGET: " + (target || "(no target provided)"),
          "TRANSCRIPT: " + transcript,
          "",
          "Please give brief pronunciation and grammar feedback.",
        ].join("\n"),
      },
    ],
  });

  const feedback = message.choices[0]?.message?.content ?? "";

  // Save the attempt
  await prisma.speakingAttempt.create({
    data: {
      userId: user.id,
      transcript,
      feedback,
    },
  });

  return NextResponse.json({ transcript, feedback });
}
