import React from "react";
import { Calendar, MapPin, Timer, CheckCircle2 } from "lucide-react";
import type { ExamItem } from "./type";
import StatusPill from "./StatusPill";

type Props = { item: ExamItem };

export default function ExamCard({ item }: Props) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6">
      <div className="flex gap-4">
        {/* Logo */}
        <div className="h-14 w-14 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
          <span className="text-slate-500 font-bold text-[12px]">
            {item.logoText || "EXAM"}
          </span>
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-[18px] sm:text-[20px] font-extrabold text-slate-900">
                {item.title}
              </h3>
              <p className="text-slate-500 mt-1">{item.org}</p>
            </div>

            <StatusPill status={item.badge} />
          </div>

          {/* Meta rows */}
          {(item.dateLeft || item.dateMid || item.dateRight) && (
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-slate-600">
              {item.dateLeft && (
                <span className="flex items-center gap-2">
                  <Calendar size={16} className="text-slate-400" />
                  {item.dateLeft}
                </span>
              )}
              {item.dateMid && (
                <span className="flex items-center gap-2">
                  <Timer size={16} className="text-slate-400" />
                  {item.dateMid}
                </span>
              )}
              {item.dateRight && (
                <span className="flex items-center gap-2">
                  <MapPin size={16} className="text-slate-400" />
                  {item.dateRight}
                </span>
              )}
            </div>
          )}

          {(item.metaLeft || item.metaRight) && (
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-slate-600">
              {item.metaLeft && (
                <span className="flex items-center gap-2">
                  <Calendar size={16} className="text-slate-400" />
                  {item.metaLeft}
                </span>
              )}
              {item.metaRight && (
                <span className="flex items-center gap-2 text-green-600 font-semibold">
                  <CheckCircle2 size={16} className="text-green-600" />
                  {item.metaRight}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
