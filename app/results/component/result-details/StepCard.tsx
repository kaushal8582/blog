import React from "react";

type Props = {
  step: number;
  title: string;
  desc: string;
};

export default function StepCard({ step, title, desc }: Props) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 flex gap-4">
      <div className="h-9 w-9 rounded-full bg-blue-50 text-[#135BEC] font-extrabold flex items-center justify-center shrink-0">
        {step}
      </div>

      <div>
        <h3 className="font-extrabold text-slate-900">{title}</h3>
        <p className="mt-1 text-slate-600 text-[14px] leading-6">{desc}</p>
      </div>
    </div>
  );
}
