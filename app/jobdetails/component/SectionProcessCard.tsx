import React from "react";
import { ChevronRight, ListOrdered } from "lucide-react";
import SectionCard from "./SectionCard";

const steps = [
  { no: "01", title: "Tier-I Exam", subtitle: "Computer Based (CBT)" },
  { no: "02", title: "Tier-II Exam", subtitle: "Objective Type" },
  { no: "03", title: "Verification", subtitle: "Document Check" },
];

export default function SelectionProcessCard() {
  return (
    <SectionCard
      title="Selection Process"
      icon={<ListOrdered className="h-5 w-5" strokeWidth={2} />}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {steps.map((s, idx) => (
          <div key={s.no} className="relative">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center sm:p-5">
              <div className="text-lg font-extrabold text-[#135BEC]">{s.no}</div>
              <div className="mt-2 font-extrabold text-slate-900">{s.title}</div>
              <div className="mt-1 text-xs text-slate-500">{s.subtitle}</div>
            </div>
            {idx !== steps.length - 1 ? (
              <div className="absolute right-0 top-1/2 hidden -translate-y-1/2 text-slate-300 sm:flex sm:-right-3">
                <ChevronRight className="h-5 w-5" strokeWidth={2.5} />
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </SectionCard>
  );
}
