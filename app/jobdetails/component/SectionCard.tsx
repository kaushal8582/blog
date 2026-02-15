import React from "react";

interface SectionCardProps {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export default function SectionCard({
  title,
  icon,
  children,
}: SectionCardProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-4 sm:px-6">
        <span className="h-6 w-1.5 shrink-0 rounded-full bg-[#135BEC]" />
        {icon ? (
          <span className="flex items-center text-[#135BEC]">{icon}</span>
        ) : null}
        <h3 className="text-base font-extrabold text-slate-900 sm:text-[17px]">
          {title}
        </h3>
      </div>
      <div className="p-4 sm:p-6">{children}</div>
    </div>
  );
}
