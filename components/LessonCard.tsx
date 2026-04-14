"use client";

import Link from "next/link";
import { BookOpen, CheckCircle2 } from "lucide-react";

interface LessonCardProps {
  id: string;
  title: string;
  description?: string;
  completed?: boolean;
}

export default function LessonCard({ id, title, description, completed }: LessonCardProps) {
  return (
    <Link
      href={`/lessons/${id}`}
      className="group flex flex-col gap-2 rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:shadow-md hover:border-primary/40"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-primary" />
          <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            {id}
          </span>
        </div>
        {completed && (
          <CheckCircle2 className="h-5 w-5 text-green-500" />
        )}
      </div>
      <h3 className="text-base font-semibold leading-tight group-hover:text-primary transition-colors">
        {title}
      </h3>
      {description && (
        <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>
      )}
    </Link>
  );
}
