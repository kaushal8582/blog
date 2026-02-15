"use client";

import type { LucideIcon } from "lucide-react";
import { Landmark, Briefcase, GraduationCap, Building2 } from "lucide-react";

const badgeStyles: Record<string, string> = {
  NEW: "bg-green-100 text-green-700",
  FEATURED: "bg-blue-100 text-blue-700",
  "ENDING SOON": "bg-yellow-100 text-yellow-700",
};

const iconByType: Record<string, LucideIcon> = {
  bank: Landmark,
  ssc: Briefcase,
  teacher: GraduationCap,
  default: Building2,
};

interface JobCardProps {
  title: string;
  org: string;
  vacancies: string;
  lastDate: string;
  badge?: keyof typeof badgeStyles;
  type?: keyof typeof iconByType;
}

export default function JobCard({
  title,
  org,
  vacancies,
  lastDate,
  badge,
  type = "default",
}: JobCardProps) {
  const Icon = iconByType[type] ?? iconByType.default;

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-slate-300 hover:shadow sm:flex-row sm:items-center sm:p-5">
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
        <Icon className="h-7 w-7" strokeWidth={1.5} />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2 gap-y-1">
          <h3 className="text-base font-bold text-slate-900 sm:text-lg">{title}</h3>
          {badge ? (
            <span
              className={`shrink-0 rounded-md px-2 py-0.5 text-xs font-semibold ${badgeStyles[badge] ?? "bg-slate-100 text-slate-700"}`}
            >
              {badge}
            </span>
          ) : null}
        </div>
        <p className="mt-1 text-sm text-slate-600 sm:text-base">
          {org} • {vacancies}
        </p>
      </div>

      <div className="flex flex-col gap-3 border-t border-slate-100 pt-4 sm:items-end sm:justify-center sm:border-0 sm:pt-0">
        <p className="text-sm text-slate-500">
          Last Date: <span className="font-medium text-slate-700">{lastDate}</span>
        </p>
        <button
          type="button"
          className="h-10 shrink-0 rounded-xl bg-blue-50 px-5 font-semibold text-[#135BEC] transition hover:bg-blue-100"
        >
          Details
        </button>
      </div>
    </div>
  );
}
