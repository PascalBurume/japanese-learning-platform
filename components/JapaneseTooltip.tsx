"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Loader2, X, BookOpen } from "lucide-react";

interface TranslationResult {
  romaji: string;
  english: string;
  breakdown: Array<{ word: string; romaji: string; meaning: string }>;
}

interface TooltipState {
  visible: boolean;
  x: number;
  y: number;
  text: string;
  loading: boolean;
  result: TranslationResult | null;
  error: string | null;
}

const JP_REGEX = /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF]/;

// In-memory cache to avoid repeated API calls for the same text
const translationCache = new Map<string, TranslationResult>();

export default function JapaneseTooltip({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const [tooltip, setTooltip] = useState<TooltipState>({
    visible: false,
    x: 0,
    y: 0,
    text: "",
    loading: false,
    result: null,
    error: null,
  });

  const dismiss = useCallback(() => {
    setTooltip((prev) => ({ ...prev, visible: false }));
  }, []);

  const handleSelection = useCallback(async () => {
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed) {
      dismiss();
      return;
    }

    const text = selection.toString().trim();
    if (!text || text.length < 1 || text.length > 150) {
      dismiss();
      return;
    }

    // Only trigger for Japanese text
    if (!JP_REGEX.test(text)) {
      dismiss();
      return;
    }

    // Position tooltip near the end of the selection
    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    const containerRect = containerRef.current?.getBoundingClientRect();

    if (!containerRect) return;

    // Position relative to the container
    const x = rect.left - containerRect.left + rect.width / 2;
    const y = rect.bottom - containerRect.top + 8;

    // Show loading state immediately
    setTooltip({
      visible: true,
      x,
      y,
      text,
      loading: true,
      result: null,
      error: null,
    });

    // Check cache first
    const cached = translationCache.get(text);
    if (cached) {
      setTooltip((prev) => ({ ...prev, loading: false, result: cached }));
      return;
    }

    // Fetch translation
    try {
      const res = await fetch("/api/ai/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!res.ok) throw new Error("Translation failed");

      const data: TranslationResult = await res.json();
      translationCache.set(text, data);

      setTooltip((prev) => ({
        ...prev,
        loading: false,
        result: data,
      }));
    } catch {
      setTooltip((prev) => ({
        ...prev,
        loading: false,
        error: "Could not translate. Try selecting a single word.",
      }));
    }
  }, [dismiss]);

  // Listen for text selection
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const onMouseUp = () => {
      // Small delay so selection is finalised
      setTimeout(handleSelection, 100);
    };

    container.addEventListener("mouseup", onMouseUp);
    return () => container.removeEventListener("mouseup", onMouseUp);
  }, [handleSelection]);

  // Dismiss when clicking outside the tooltip
  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (tooltipRef.current && !tooltipRef.current.contains(e.target as Node)) {
        dismiss();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [dismiss]);

  // Clamp tooltip position to avoid overflow
  const tooltipStyle: React.CSSProperties = {
    position: "absolute",
    left: Math.max(8, Math.min(tooltip.x - 150, (containerRef.current?.offsetWidth ?? 600) - 316)),
    top: tooltip.y,
    zIndex: 50,
    width: 300,
  };

  return (
    <div ref={containerRef} className="relative select-text">
      {children}

      {/* Translation Tooltip */}
      {tooltip.visible && (
        <div
          ref={tooltipRef}
          style={tooltipStyle}
          className="rounded-xl border border-border bg-card shadow-xl text-card-foreground overflow-hidden"
          onMouseDown={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-3 py-2 bg-primary/5 border-b border-border">
            <span className="text-lg font-bold jp-text leading-tight text-foreground">
              {tooltip.text}
            </span>
            <button
              onClick={dismiss}
              className="rounded-md p-0.5 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Body */}
          <div className="px-3 py-2.5">
            {tooltip.loading && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground py-1">
                <Loader2 className="h-4 w-4 animate-spin" />
                Translating…
              </div>
            )}

            {tooltip.error && (
              <p className="text-xs text-red-500 py-1">{tooltip.error}</p>
            )}

            {tooltip.result && !tooltip.loading && (
              <div className="space-y-1.5">
                {/* Romaji */}
                <div className="flex items-baseline gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-primary/70 w-14 shrink-0">
                    Romaji
                  </span>
                  <span className="text-sm italic text-muted-foreground">
                    {tooltip.result.romaji}
                  </span>
                </div>
                {/* English */}
                <div className="flex items-baseline gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-primary/70 w-14 shrink-0">
                    English
                  </span>
                  <span className="text-sm font-medium text-foreground">
                    {tooltip.result.english}
                  </span>
                </div>

                {/* Word breakdown (if more than 1 word) */}
                {tooltip.result.breakdown && tooltip.result.breakdown.length > 1 && (
                  <div className="mt-2 pt-2 border-t border-border">
                    <div className="flex items-center gap-1 mb-1.5">
                      <BookOpen className="h-3 w-3 text-primary/60" />
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary/70">
                        Breakdown
                      </span>
                    </div>
                    <div className="space-y-1">
                      {tooltip.result.breakdown.map((item, i) => (
                        <div key={i} className="flex items-baseline gap-2 text-xs">
                          <span className="jp-text font-semibold text-foreground min-w-[4rem]">
                            {item.word}
                          </span>
                          <span className="italic text-muted-foreground">
                            {item.romaji}
                          </span>
                          <span className="text-muted-foreground">—</span>
                          <span className="text-foreground">{item.meaning}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
