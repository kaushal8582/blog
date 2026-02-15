import React from "react";
import { CheckCircle, Dumbbell, GraduationCap } from "lucide-react";
import type { Job } from "@/lib/jobs-api";
import SectionCard from "./SectionCard";
import StandardsTable from "./StandardTable";

export default function EligibilityCard({ job }: { job?: Job | null }) {
  const hasDescription = job?.description?.trim?.();

  return (
    <SectionCard
      title="Eligibility Criteria"
      icon={<CheckCircle className="h-5 w-5" strokeWidth={2} />}
    >
      <div className="space-y-6">
        <div>
          <h4 className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
            <GraduationCap
              className="h-[18px] w-[18px] text-[#135BEC]"
              strokeWidth={2}
            />
            {hasDescription ? "Details" : "Educational Qualification"}
          </h4>
          <div className="mt-3 space-y-3 text-[13.5px] leading-6 text-slate-600">
            {hasDescription ? (
              <div
                className="prose prose-slate max-w-none prose-p:mt-2 prose-p:leading-6"
                dangerouslySetInnerHTML={{ __html: job!.description! }}
              />
            ) : (
              <>
                <p>
                  <span className="font-bold text-slate-800">Bachelor&apos;s Degree:</span>{" "}
                  Must possess a Bachelor&apos;s Degree from a recognized University or equivalent.
                </p>
                <p>
                  <span className="font-bold text-slate-800">For Junior Statistical Officer:</span>{" "}
                  Bachelor&apos;s Degree in any subject with at least 60% Marks in Mathematics at
                  12th standard level OR Bachelor&apos;s Degree in any subject with Statistics as
                  one of the subjects at degree level.
                </p>
                <p>
                  <span className="font-bold text-slate-800">Final Year Students:</span>{" "}
                  Candidates appearing in the final year of their graduation can also apply, provided
                  they possess essential qualification on or before the cutoff date.
                </p>
              </>
            )}
          </div>
        </div>

        {!hasDescription && (
          <div>
            <h4 className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
              <Dumbbell
                className="h-[18px] w-[18px] text-[#135BEC]"
                strokeWidth={2}
              />
              Physical Standards (For specific posts)
            </h4>
            <StandardsTable />
          </div>
        )}
      </div>
    </SectionCard>
  );
}
