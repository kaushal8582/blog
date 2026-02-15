import React from "react";
import Link from "next/link";
import { CalendarDays, Users } from "lucide-react";
import { TagPill } from "./TagPill";
import type { ResultItem } from "./types";

type Props = { item: ResultItem };

export default function ResultCard({ item }: Props) {
  const primary = item.actions.find((a) => a.variant === "primary");
  const outline = item.actions.find((a) => a.variant === "outline");

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6">
      {/* Tags row */}
      <div className="flex flex-wrap items-center gap-2">
        {item.tags.map((t, idx) => (
          <TagPill key={`${t.label}-${idx}`} {...t} />
        ))}
      </div>

      <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-[18px] sm:text-[20px] font-extrabold text-slate-900">
            {item.title}
          </h3>

          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-slate-500 text-[14px]">
            <span className="flex items-center gap-2">
              <CalendarDays size={16} className="text-slate-400" />
              {item.metaLeft}
            </span>
            <span className="flex items-center gap-2">
              <Users size={16} className="text-slate-400" />
              {item.metaRight}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 sm:justify-end">
          {outline ? (
            <button
              type="button"
              className="h-10 rounded-xl border border-[#135BEC] px-5 font-bold text-[#135BEC] transition hover:bg-blue-50"
            >
              {outline.label}
            </button>
          ) : null}

          {primary ? (
            item.slug ? (
              <Link
                href={`/results/${item.slug}`}
                className="inline-flex h-10 items-center rounded-xl bg-[#135BEC] px-5 font-bold text-white shadow-[0_10px_15px_-3px_rgba(19,91,236,0.20),0_4px_6px_-4px_rgba(19,91,236,0.20)] transition hover:opacity-95"
              >
                {primary.label}
              </Link>
            ) : (
              <button
                type="button"
                className="h-10 rounded-xl bg-[#135BEC] px-5 font-bold text-white shadow-[0_10px_15px_-3px_rgba(19,91,236,0.20),0_4px_6px_-4px_rgba(19,91,236,0.20)] transition hover:opacity-95"
              >
                {primary.label}
              </button>
            )
          ) : null}
        </div>
      </div>
    </div>
  );
}
