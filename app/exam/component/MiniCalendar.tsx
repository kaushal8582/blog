import React from "react";

type Props = {
  monthLabel?: string;
  activeDays?: number[]; // blue highlight
  greenDays?: number[];  // green highlight
};

export default function MiniCalendar({
  monthLabel = "Feb",
  activeDays = [5, 18],
  greenDays = [19],
}: Props) {
  const days = ["S", "M", "T", "W", "T", "F", "S"];
  const grid = [
    [28, 29, 30, 31, 1, 2, 3],
    [4, 5, 6, 7, 8, 9, 10],
    [11, 12, 13, 14, 15, 16, 17],
    [18, 19, 20, 21, null, null, null],
  ];

  const isActive = (d: number) => activeDays.includes(d);
  const isGreen = (d: number) => greenDays.includes(d);

  return (
    <div>
      <div className="grid grid-cols-7 gap-2 text-[11px] text-slate-400 font-bold mt-5">
        {days.map((d, idx) => (
          <div key={`day-${idx}`} className="text-center">
            {d}
          </div>
        ))}
      </div>

      <div className="mt-3 space-y-2">
        {grid.map((row, idx) => (
          <div key={idx} className="grid grid-cols-7 gap-2">
            {row.map((d, i) => {
              if (!d)
                return (
                  <div key={i} className="h-9 rounded-lg bg-transparent" />
                );

              const base =
                d >= 28 ? "text-slate-300 bg-slate-50" : "text-slate-700 bg-slate-50";

              const active = isActive(d) ? "bg-[#135BEC] text-white" : "";
              const green = isGreen(d) ? "bg-green-500 text-white" : "";

              return (
                <div
                  key={i}
                  className={`h-9 rounded-lg flex items-center justify-center text-[13px] font-semibold ${base} ${active} ${green}`}
                >
                  {d}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
