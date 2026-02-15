import React from "react";
import { ClipboardList } from "lucide-react";
import type { Job } from "@/lib/jobs-api";
import SectionCard from "./SectionCard";

const defaultSteps = [
  "Visit the official website mentioned in the notification.",
  'Click on "Apply" or "Registration" link for the examination.',
  "Register yourself using a valid email ID and mobile number.",
  "Fill in all personal and educational details carefully. Upload documents as per prescribed format.",
  "Pay the application fee online (if applicable) and submit the form. Print a copy for future reference.",
];

export default function HowToApplyCard({ job }: { job?: Job | null }) {
  const applyUrl = job?.links?.find((l) => /apply|application|registration/i.test(l.label))?.url;
  const steps =
    applyUrl && job?.organization && typeof job.organization === "object"
      ? [
          `Visit the official website: ${(job.organization as { website?: string }).website ?? applyUrl}`,
          'Click on "Apply" or "Registration" link for this recruitment.',
          "Register yourself using a valid email ID and mobile number.",
          "Fill in all details, upload documents as per format, pay fee if applicable, and submit.",
        ]
      : defaultSteps;

  return (
    <SectionCard
      title="How to Apply"
      icon={<ClipboardList className="h-5 w-5" strokeWidth={2} />}
    >
      <div className="space-y-4">
        {steps.map((t, i) => (
          <div key={i} className="flex gap-3">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-extrabold text-[#135BEC]">
              {i + 1}
            </div>
            <p className="text-sm leading-6 text-slate-600">{t}</p>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}
