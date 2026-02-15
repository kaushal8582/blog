import React from "react";
import { FileText } from "lucide-react";
import type { Job } from "@/lib/jobs-api";
import SectionCard from "./SectionCard";

function Item({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[11px] font-extrabold uppercase tracking-wide text-slate-400">
        {label}
      </p>
      <p className="mt-1 text-sm font-semibold text-slate-700">{value}</p>
    </div>
  );
}

function formatDate(s: string | undefined | null): string {
  if (!s) return "—";
  const d = new Date(s);
  return isNaN(d.getTime()) ? "—" : d.toLocaleDateString("en-IN", { day: "2-digit", month: "2-digit", year: "numeric" });
}

export default function QuickSummaryCard({ job }: { job?: Job | null }) {
  const org = job && typeof job.organization === "object" && job.organization ? job.organization : null;
  const orgName = org?.name ?? "—";
  const vacancyText = job?.totalVacancies != null ? `${job.totalVacancies.toLocaleString("en-IN")} Posts` : "—";
  const fee = job?.feeStructure;
  const feeText =
    fee?.genObcEws || fee?.scStPh || fee?.female
      ? [fee.genObcEws && `Gen/OBC: ₹${fee.genObcEws}`, fee.scStPh && `SC/ST: ₹${fee.scStPh}`, fee.female && `Female: ₹${fee.female}`]
          .filter(Boolean)
          .join(" | ") || "—"
      : "—";
  const dates =
    job?.importantDates?.length
      ? job.importantDates
          .slice()
          .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
          .map((d) => `${d.label}: ${formatDate(d.date)}`)
          .join(" | ")
      : job?.applicationDeadline
        ? `Last Date: ${formatDate(job.applicationDeadline)}`
        : "—";

  return (
    <SectionCard
      title="Quick Summary"
      icon={<FileText className="h-5 w-5" strokeWidth={2} />}
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Item label="Organization" value={orgName} />
        <Item
          label="Post Name"
          value={job?.vacancies?.map((v) => v.postName).filter(Boolean).join(", ") || "—"}
        />
        <Item label="Total Vacancy" value={vacancyText} />
        <Item label="Application Fee" value={feeText} />
        <Item label="Important Dates" value={dates} />
        <Item label="Age Limit" value={job?.description ? "See notification" : "—"} />
      </div>
    </SectionCard>
  );
}
