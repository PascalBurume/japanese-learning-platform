"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import type { LessonMeta } from "@/lib/lessons";

interface LessonSidebarProps {
  lessons: LessonMeta[];
}

export default function LessonSidebar({ lessons }: LessonSidebarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const sidebar = (
    <div className="flex flex-col h-full">
      {/* Brand */}
      <div className="px-6 pt-7 pb-5 border-b border-ink/[0.12]">
        <span className="font-[family-name:var(--font-noto-serif-jp)] text-lg text-ink tracking-[0.05em] block mb-1">
          はじめての日本語
        </span>
        <span className="text-[11px] text-ink/50 tracking-[0.12em] uppercase">
          Japanese for Beginners
        </span>
      </div>

      {/* Label */}
      <div className="px-6 pt-5 pb-2 text-[10px] tracking-[0.15em] uppercase text-ink/40">
        Lessons
      </div>

      {/* Navigation */}
      <ul className="px-3 pb-6 flex-1 overflow-y-auto">
        {lessons.map((lesson) => {
          const num = lesson.id.replace("L", "").replace(/^0/, "");
          const href = `/lessons/${lesson.id}`;
          const active = pathname === href;
          return (
            <li key={lesson.id}>
              <Link
                href={href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] transition-all ${
                  active
                    ? "bg-ink text-orange-100"
                    : "text-ink/60 hover:bg-ink/[0.08] hover:text-ink"
                }`}
              >
                <span
                  className={`text-[10px] font-medium min-w-[22px] h-[22px] rounded-full flex items-center justify-center ${
                    active ? "bg-ink/20 text-orange-100" : "bg-ink/[0.10]"
                  }`}
                >
                  {num}
                </span>
                <span className="font-[family-name:var(--font-noto-jp)] text-xs truncate">
                  {lesson.title}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed top-[60px] left-3 z-50 lg:hidden w-9 h-9 rounded-lg bg-orange-500 text-ink flex items-center justify-center shadow-lg"
        aria-label="Toggle lesson navigation"
      >
        {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
      </button>

      {/* Mobile overlay */}
      {open && (
        <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={() => setOpen(false)} />
      )}

      {/* Sidebar — mobile: slide-in overlay, desktop: fixed */}
      <aside
        className={`fixed top-0 left-0 z-40 w-[260px] min-h-screen bg-orange-500 overflow-y-auto transition-transform duration-200 ${
          open ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        {sidebar}
      </aside>
    </>
  );
}
