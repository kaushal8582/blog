"use client";

import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";
import { useState } from "react";
import SectionCard from "./SectionCard";

const faqs = [
  {
    q: "What is the last date to apply for SSC CGL 2024?",
    a: "The last date to submit the online application is 24 July 2024 (up to 23:00 hours).",
  },
  {
    q: "Is there any negative marking in the Tier-I exam?",
    a: "Yes, negative marking applies as per SSC notification. Please refer to the official notice for exact details.",
  },
];

export default function FAQCard() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <SectionCard
      title="Frequently Asked Questions"
      icon={<HelpCircle className="h-5 w-5" strokeWidth={2} />}
    >
      <div className="space-y-3">
        {faqs.map((f, idx) => {
          const open = idx === openIndex;
          return (
            <div
              key={f.q}
              className="overflow-hidden rounded-xl border border-slate-200"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(open ? -1 : idx)}
                className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left"
              >
                <span className="text-sm font-bold text-slate-900">{f.q}</span>
                <span className="shrink-0 text-slate-500">
                  {open ? (
                    <ChevronUp className="h-5 w-5" strokeWidth={2} />
                  ) : (
                    <ChevronDown className="h-5 w-5" strokeWidth={2} />
                  )}
                </span>
              </button>
              {open ? (
                <div className="border-t border-slate-100 px-4 pb-4 pt-0 text-[13px] leading-6 text-slate-600">
                  {f.a}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </SectionCard>
  );
}
