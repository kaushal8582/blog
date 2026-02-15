"use client";

import { ChevronRight, FileText, Link as LinkIcon } from "lucide-react";
import type { Job } from "@/lib/jobs-api";

export default function OfficialLinksCard({ job }: { job?: Job | null }) {
  const links = job?.links?.slice().sort((a, b) => (a.order ?? 0) - (b.order ?? 0)) ?? [];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <h3 className="text-sm font-extrabold text-slate-900">Official Links</h3>
      <div className="mt-4 space-y-3">
        {links.length === 0 ? (
          <p className="text-sm text-slate-500">No official links added.</p>
        ) : (
          links.map((link, i) => {
            const isPdf = /\.pdf$/i.test(link.url) || /notification|pdf/i.test(link.label);
            return (
              <a
                key={i}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-between rounded-xl px-4 py-3 transition hover:opacity-95 ${
                  isPdf ? "border border-red-200 bg-red-50" : "border border-blue-200 bg-blue-50"
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  {isPdf ? (
                    <FileText className="h-5 w-5 shrink-0 text-red-500" strokeWidth={2} />
                  ) : (
                    <LinkIcon className="h-5 w-5 shrink-0 text-[#135BEC]" strokeWidth={2} />
                  )}
                  <div className="min-w-0">
                    <p
                      className={`text-[13px] font-bold ${isPdf ? "text-red-600" : "text-[#135BEC]"}`}
                    >
                      {link.label}
                    </p>
                    <p className="text-[11px] truncate text-slate-500">{link.url}</p>
                  </div>
                </div>
                <ChevronRight
                  className="h-5 w-5 shrink-0 text-[#135BEC]"
                  strokeWidth={2.5}
                />
              </a>
            );
          })
        )}
      </div>
    </div>
  );
}
