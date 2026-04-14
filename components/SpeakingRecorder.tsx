"use client";

import { useState, useRef } from "react";
import { Mic, Square, Loader2, ChevronRight } from "lucide-react";

interface SpeakingRecorderProps {
  targetPhrase?: string;
  onComplete?: () => void;
}

export default function SpeakingRecorder({ targetPhrase, onComplete }: SpeakingRecorderProps) {
  const [status, setStatus] = useState<"idle" | "recording" | "processing">("idle");
  const [transcript, setTranscript] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null);

  function startRecording() {
    setError(null);
    setTranscript(null);
    setFeedback(null);

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError("Speech recognition is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "ja-JP";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognitionRef.current = recognition;

    recognition.onresult = async (event: any) => {
      const result = event.results[0][0].transcript;
      setTranscript(result);
      setStatus("processing");

      try {
        const res = await fetch("/api/ai/speaking", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ transcript: result, target: targetPhrase ?? "" }),
        });
        if (!res.ok) throw new Error("Feedback failed");
        const data = await res.json();
        setFeedback(data.feedback);
      } catch {
        setError("Failed to get feedback. Please try again.");
      } finally {
        setStatus("idle");
      }
    };

    recognition.onerror = (event: any) => {
      if (event.error === "not-allowed") {
        setError(
          "Microphone access was denied. Please open this page in Chrome or Edge, then allow microphone access when prompted."
        );
      } else if (event.error === "no-speech") {
        setError("No speech detected. Please speak clearly and try again.");
      } else if (event.error === "network") {
        setError("Network error. Please check your connection and try again.");
      } else {
        setError(`Speech recognition error: ${event.error}`);
      }
      setStatus("idle");
    };

    recognition.onerror = (event: any) => {
      if (event.error === "not-allowed") {
        setError(
          "Microphone access was denied. Please open this page in Chrome or Edge, then allow microphone access when prompted."
        );
      } else if (event.error === "no-speech") {
        setError("No speech detected. Please speak clearly and try again.");
      } else if (event.error === "network") {
        setError("Network error. Please check your connection and try again.");
      } else {
        setError(`Speech recognition error: ${event.error}`);
      }
      setStatus("idle");
    };

    recognition.onend = () => {
      if (status === "recording") setStatus("idle");
    };

    recognition.start();
    setStatus("recording");
  }

  function stopRecording() {
    recognitionRef.current?.stop();
    setStatus("idle");
  }

  return (
    <div className="flex flex-col items-center gap-5">

      <button
        onClick={status === "recording" ? stopRecording : startRecording}
        disabled={status === "processing"}
        className={`flex h-20 w-20 items-center justify-center rounded-full transition-all ${
          status === "recording"
            ? "bg-red-500 text-white animate-pulse"
            : status === "processing"
            ? "bg-muted text-muted-foreground"
            : "bg-primary text-primary-foreground hover:bg-primary/90"
        }`}
      >
        {status === "recording" ? (
          <Square className="h-8 w-8" />
        ) : status === "processing" ? (
          <Loader2 className="h-8 w-8 animate-spin" />
        ) : (
          <Mic className="h-8 w-8" />
        )}
      </button>

      <p className="text-sm text-muted-foreground">
        {status === "recording"
          ? "Listening... Click to stop"
          : status === "processing"
          ? "Analyzing your pronunciation..."
          : "Click to start speaking"}
      </p>

      {error && <p className="text-sm text-red-500">{error}</p>}

      {transcript && (
        <div className="w-full space-y-3">
          <div className="rounded-lg bg-muted p-4">
            <p className="text-xs font-medium text-muted-foreground mb-1">You said:</p>
            <p className="text-lg jp-text">{transcript}</p>
          </div>
          {feedback && (
            <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
              <p className="text-xs font-medium text-primary mb-1">AI Feedback:</p>
              <p className="text-sm whitespace-pre-wrap">{feedback}</p>
            </div>
          )}
          {feedback && onComplete && (
            <button
              onClick={onComplete}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary/90 transition-colors"
            >
              Try Next Phrase <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
