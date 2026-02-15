import React from "react";
import MiniCalendar from "./MiniCalendar";

export default function ExamSummaryCard() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6">
      <h3 className="text-[16px] font-extrabold text-slate-900">Exam Summary (Feb)</h3>

      <div className="mt-4 space-y-3 text-[14px]">
        <Row label="Upcoming Exams" value="12" valueClass="text-slate-900" />
        <Row label="Registration Closes" value="04" valueClass="text-orange-500" />
        <Row label="Admit Cards Pending" value="02" valueClass="text-[#135BEC]" />
      </div>

      <div className="mt-5 border-t border-slate-100 pt-5">
        <MiniCalendar />
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  valueClass,
}: {
  label: string;
  value: string;
  valueClass: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-slate-600">{label}</span>
      <span className={`font-extrabold ${valueClass}`}>{value}</span>
    </div>
  );
}
