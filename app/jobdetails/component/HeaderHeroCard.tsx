"use client";

import { Calendar, ExternalLink, MapPin } from "lucide-react";
import type { Job } from "@/lib/jobs-api";

function formatDate(s: string | undefined | null): string {
  if (!s) return "—";
  const d = new Date(s);
  return isNaN(d.getTime()) ? "—" : d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export default function HeaderHeroCard({ job }: { job?: Job | null }) {
  const org = job && typeof job.organization === "object" && job.organization ? job.organization : null;
  const deadline = job?.applicationDeadline ? new Date(job.applicationDeadline) : null;
  const closed = deadline ? deadline < new Date() : false;
  const applyLink = job?.links?.find((l) => /apply|application|registration/i.test(l.label)) ?? job?.links?.[0];

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold uppercase tracking-wide text-[#135BEC]">
            {job?.jobCategory ?? "Job"}
          </p>
          <h1 className="mt-2 text-lg font-extrabold leading-snug text-slate-900 sm:text-xl md:text-2xl">
            {job?.title ?? "Job Title"}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-slate-500">
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0" strokeWidth={2} />
              {job?.location ?? "—"}
            </span>
            <span className="flex items-center gap-2">
              <Calendar className="h-4 w-4 shrink-0" strokeWidth={2} />
              Last Date: {formatDate(job?.applicationDeadline ?? undefined)}
            </span>
          </div>
        </div>
        <span
          className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-bold ${
            closed ? "bg-slate-100 text-slate-600" : "bg-green-100 text-green-700"
          }`}
        >
          {closed ? "CLOSED" : "ACTIVE NOW"}
        </span>
      </div>
      {applyLink && !closed && (
        <div className="mt-5 sm:mt-6">
          <a
            href={applyLink.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#135BEC] px-5 font-bold text-white transition hover:opacity-95"
          >
            Apply Online Now
            <ExternalLink className="h-4 w-4" strokeWidth={2.5} />
          </a>
        </div>
      )}
    </div>
  );
}
