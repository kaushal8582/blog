import React from "react";
import { FileText, Calculator, Calendar } from "lucide-react";
import type { QuickResource } from "./types";

const resources: QuickResource[] = [
  { label: "Previous Year Cut-offs", icon: "file" },
  { label: "Answer Key Calculator", icon: "calculator" },
  { label: "Upcoming Result Calendar", icon: "calendar" },
];

export default function QuickResourcesCard() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6">
      <p className="text-[12px] font-extrabold tracking-[1.6px] uppercase text-slate-400">
        Quick Resources
      </p>

      <div className="mt-4 space-y-4">
        {resources.map((r) => (
          <button
            type="button"
            key={r.label}
            className="flex w-full items-center gap-3 text-left text-slate-700 transition hover:text-[#135BEC]"
          >
            <Icon name={r.icon} />
            <span className="font-semibold">{r.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Icon({ name }: { name: QuickResource["icon"] }) {
  const cls = "text-[#135BEC]";
  if (name === "file") return <FileText size={18} className={cls} />;
  if (name === "calculator") return <Calculator size={18} className={cls} />;
  return <Calendar size={18} className={cls} />;
}
