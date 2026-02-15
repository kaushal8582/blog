"use client";

import { ArrowRight } from "lucide-react";

interface SectionHeaderProps {
  title: string;
  actionText?: string;
  onAction?: () => void;
}

export default function SectionHeader({
  title,
  actionText,
  onAction,
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <span className="h-8 w-1.5 shrink-0 rounded-full bg-[#135BEC] sm:w-[6px]" />
        <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">{title}</h2>
      </div>

      {actionText ? (
        <button
          type="button"
          onClick={onAction}
          className="flex items-center gap-1 text-[#135BEC] font-semibold transition hover:underline"
        >
          {actionText}
          <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
        </button>
      ) : null}
    </div>
  );
}
