import React from "react";

export default function StandardsTable() {
  return (
    <div className="mt-5 overflow-hidden rounded-xl border border-slate-200">
      <div className="grid grid-cols-3 bg-slate-50 text-xs font-bold text-slate-700">
        <div className="p-3">Standard</div>
        <div className="p-3">Male Candidates</div>
        <div className="p-3">Female Candidates</div>
      </div>
      <div className="grid grid-cols-3 text-[13px] text-slate-700">
        <div className="border-t border-slate-200 p-3">Height</div>
        <div className="border-t border-slate-200 p-3">157.5 cm</div>
        <div className="border-t border-slate-200 p-3">152 cm</div>
        <div className="border-t border-slate-200 p-3">Chest</div>
        <div className="border-t border-slate-200 p-3">81 cm (expanded)</div>
        <div className="border-t border-slate-200 p-3">N/A</div>
      </div>
    </div>
  );
}
