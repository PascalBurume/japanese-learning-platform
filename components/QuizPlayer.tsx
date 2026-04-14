"use client";

import { useState, useEffect, useCallback } from "react";
import { CheckCircle2, XCircle, Loader2, RotateCcw } from "lucide-react";

interface Question {
  question: string;
  options: string[];
  correct: number;
  explanation?: string;
}

interface QuizPlayerProps {
  lessonId: string;
}

export default function QuizPlayer({ lessonId }: QuizPlayerProps) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadQuiz = useCallback(async () => {
    setLoading(true);
    setError(null);
    setQuestions([]);
    setCurrent(0);
    setScore(0);
    setFinished(false);
    setSelected(null);
    setShowAnswer(false);

    try {
      const res = await fetch("/api/ai/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonId, count: 5 }),
      });
      if (!res.ok) throw new Error("Failed to generate quiz");
      const data = await res.json();
      setQuestions(data.questions ?? []);
    } catch {
      setError("Failed to generate quiz. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [lessonId]);

  useEffect(() => {
    loadQuiz();
  }, [loadQuiz]);

  function handleSelect(index: number) {
    if (showAnswer) return;
    setSelected(index);
    setShowAnswer(true);
    if (index === questions[current].correct) {
      setScore((s) => s + 1);
    }
  }

  function handleNext() {
    if (current + 1 >= questions.length) {
      setFinished(true);
      // Save quiz result
      fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "quiz", lessonId, score: score, total: questions.length }),
      }).catch(() => {});
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
      setShowAnswer(false);
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-16">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-sm text-muted-foreground">Generating quiz with AI...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center gap-3 py-16">
        <p className="text-red-500 text-sm">{error}</p>
        <button onClick={loadQuiz} className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
          <RotateCcw className="h-4 w-4" /> Retry
        </button>
      </div>
    );
  }

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="flex flex-col items-center gap-4 py-16 text-center">
        <div className="text-5xl font-bold text-primary">{pct}%</div>
        <p className="text-lg font-medium">
          {score}/{questions.length} correct
        </p>
        <p className="text-sm text-muted-foreground">
          {pct >= 80 ? "Great job! 🎉" : pct >= 50 ? "Good effort! Keep studying." : "Review the lesson and try again."}
        </p>
        <button onClick={loadQuiz} className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
          <RotateCcw className="h-4 w-4" /> New Quiz
        </button>
      </div>
    );
  }

  const q = questions[current];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>
          Question {current + 1} of {questions.length}
        </span>
        <span>Score: {score}</span>
      </div>

      <h3 className="text-lg font-semibold jp-text">{q.question}</h3>

      <div className="space-y-2">
        {q.options.map((opt, i) => {
          let optClass = "border-border hover:border-primary/40 hover:bg-muted";
          if (showAnswer) {
            if (i === q.correct) optClass = "border-green-500 bg-green-50 dark:bg-green-950";
            else if (i === selected) optClass = "border-red-500 bg-red-50 dark:bg-red-950";
            else optClass = "border-border opacity-60";
          }
          return (
            <button
              key={i}
              onClick={() => handleSelect(i)}
              disabled={showAnswer}
              className={`flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors ${optClass}`}
            >
              {showAnswer && i === q.correct && <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0" />}
              {showAnswer && i === selected && i !== q.correct && <XCircle className="h-5 w-5 text-red-500 shrink-0" />}
              <span className="jp-text">{opt}</span>
            </button>
          );
        })}
      </div>

      {showAnswer && q.explanation && (
        <p className="rounded-lg bg-muted p-3 text-sm text-muted-foreground jp-text">
          {q.explanation}
        </p>
      )}

      {showAnswer && (
        <button
          onClick={handleNext}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          {current + 1 >= questions.length ? "View Results" : "Next Question"}
        </button>
      )}
    </div>
  );
}
