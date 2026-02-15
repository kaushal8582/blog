"use client";

import Link from "next/link";
import {
  Users,
  IndianRupee,
  GraduationCap,
  Calendar,
  AlertCircle,
  ArrowRight,
} from "lucide-react";

const chipStyle: Record<string, string> = {
  "CENTRAL GOVT": "border border-blue-200 bg-blue-50 text-[#135BEC]",
  "BANKING / PSU": "border border-blue-200 bg-blue-50 text-[#135BEC]",
  RAILWAYS: "border border-blue-200 bg-blue-50 text-[#135BEC]",
  "REGISTRATION CLOSED":
    "border border-slate-200 bg-slate-100 text-slate-500",
};

interface JobListCardProps {
  logoText?: string;
  title: string;
  vacancies: string;
  pay: string;
  qualification: string;
  chip: string;
  deadlineLabel?: string;
  deadlineValue?: string;
  deadlineDanger?: boolean;
  statusLabel?: string;
  statusValue?: string;
  closed?: boolean;
  /** Slug for job details page. View Details links to /jobdetails/[slug] */
  slug?: string;
}

function InfoItem({
  icon: Icon,
  text,
}: {
  icon: import("lucide-react").LucideIcon;
  text: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <Icon className="h-4 w-4 shrink-0 text-slate-400" strokeWidth={1.8} />
      <span className="text-sm sm:text-[15px] text-slate-600">{text}</span>
    </div>
  );
}

export default function JobListCard({
  logoText = "SSC",
  title,
  vacancies,
  pay,
  qualification,
  chip,
  deadlineLabel,
  deadlineValue,
  deadlineDanger,
  statusLabel,
  statusValue,
  closed,
  slug,
}: JobListCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-5">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-slate-100 sm:h-16 sm:w-16">
          <span className="text-xs font-bold text-slate-500 sm:text-[12px]">
            {logoText}
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
            <h3 className="text-lg font-extrabold text-slate-900 sm:text-[20px]">
              {title}
            </h3>
            <span
              className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold tracking-wide whitespace-nowrap ${
                chipStyle[chip] ??
                "border border-slate-200 bg-slate-100 text-slate-700"
              }`}
            >
              {chip}
            </span>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">
            <InfoItem icon={Users} text={`${vacancies} Vacancies`} />
            <InfoItem icon={IndianRupee} text={pay} />
            <InfoItem icon={GraduationCap} text={qualification} />
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-4 border-t border-slate-100 pt-5 sm:mt-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2 text-[13px] text-slate-500">
          {deadlineLabel != null && deadlineValue != null && (
            <>
              <span className="font-bold uppercase text-slate-400">
                {deadlineLabel}:
              </span>
              <span
                className={`inline-flex items-center gap-2 rounded-lg px-3 py-1 ${
                  deadlineDanger ? "bg-red-50 text-red-600" : "bg-slate-100 text-slate-600"
                }`}
              >
                {deadlineDanger ? (
                  <AlertCircle className="h-4 w-4" strokeWidth={2} />
                ) : (
                  <Calendar className="h-4 w-4" strokeWidth={1.8} />
                )}
                {deadlineValue}
              </span>
            </>
          )}
          {statusLabel != null && statusValue != null && (
            <>
              <span className="hidden font-bold uppercase text-slate-400 md:ml-4 md:inline">
                {statusLabel}:
              </span>
              <span className="font-semibold text-slate-600">{statusValue}</span>
            </>
          )}
        </div>

        {closed ? (
          <button
            type="button"
            className="h-11 cursor-not-allowed rounded-xl bg-slate-100 px-6 font-bold text-slate-500"
            disabled
          >
            Application Closed
          </button>
        ) : slug ? (
          <Link
            href={`/jobdetails/${slug}`}
            className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#135BEC] px-6 font-bold text-white transition hover:opacity-95"
          >
            View Details
            <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
          </Link>
        ) : (
          <button
            type="button"
            className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#135BEC] px-6 font-bold text-white transition hover:opacity-95"
          >
            View Details
            <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
          </button>
        )}
      </div>
    </div>
  );
}
