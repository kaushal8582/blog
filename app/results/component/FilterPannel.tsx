"use client";

import React, { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { FilterGroup } from "./FilterGroup";
import YearSelect from "./YearSelect";
import SubscribeCard from "./SubscribeCard";

export default function FilterPannel() {
  const [year, setYear] = useState("2023");
  const [selected, setSelected] = useState({
    month: ["December 2023"],
    body: ["UPSC"],
  });

  const groups = useMemo(
    () => ({
      month: [
        { label: "January 2024", value: "January 2024" },
        { label: "December 2023", value: "December 2023" },
        { label: "November 2023", value: "November 2023" },
      ],
      body: [
        { label: "UPSC", value: "UPSC" },
        { label: "SSC", value: "SSC" },
        { label: "Banking (IBPS/SBI)", value: "Banking (IBPS/SBI)" },
        { label: "Railways (RRB)", value: "Railways (RRB)" },
      ],
    }),
    []
  );

  const toggle = (key: "month" | "body", val: string) => {
    setSelected((prev) => {
      const arr = prev[key];
      const exists = arr.includes(val);
      return { ...prev, [key]: exists ? arr.filter((x) => x !== val) : [...arr, val] };
    });
  };

  const reset = () => {
    setSelected({ month: [], body: [] });
    setYear("2023");
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <SlidersHorizontal size={18} className="text-slate-700" />
          <h3 className="text-[18px] font-extrabold text-slate-900">Filters</h3>
        </div>

        <button
          type="button"
          onClick={reset}
          className="text-[14px] font-semibold text-[#135BEC] hover:underline"
        >
          Reset
        </button>
      </div>

      <FilterGroup
        title="Result Month"
        items={groups.month}
        selected={selected.month}
        onToggle={(v) => toggle("month", v)}
      />

      <FilterGroup
        title="Conducting Body"
        items={groups.body}
        selected={selected.body}
        onToggle={(v) => toggle("body", v)}
      />

      <YearSelect value={year} onChange={setYear} />

      <SubscribeCard />
    </div>
  );
}
