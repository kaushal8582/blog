import React from "react";
import type { ExamStatus } from "./type";

type Props = { status: ExamStatus };

const styles: Record<ExamStatus, string> = {
  "APPLICATION OPEN": "bg-green-100 text-green-700",
  "ADMIT CARD OUT": "bg-blue-100 text-blue-700",
  "RESULT DECLARED": "bg-slate-100 text-slate-700",
  "REGISTRATION CLOSED": "bg-slate-100 text-slate-500",
};

export default function StatusPill({ status }: Props) {
  return (
    <span
      className={`px-3 py-1 rounded-full text-[12px] font-bold tracking-wide whitespace-nowrap ${styles[status]}`}
    >
      {status}
    </span>
  );
}
