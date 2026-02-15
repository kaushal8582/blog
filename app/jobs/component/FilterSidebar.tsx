"use client";

import React, { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import FilterGroup from "./FilterGroup";
import WhatsAppCard from "./WatsappCard";

type FilterKey = "qualification" | "category" | "sector";

interface SelectedState {
  qualification: string[];
  category: string[];
  sector: string[];
}

interface FilterSidebarProps {
  /** When true, hide the "Filters" header row (e.g. when used inside mobile drawer). */
  embeddedInDrawer?: boolean;
}

export default function FilterSidebar({
  embeddedInDrawer = false,
}: FilterSidebarProps) {
  const [selected, setSelected] = useState<SelectedState>({
    qualification: ["Graduate"],
    category: ["Central Govt"],
    sector: [],
  });

  const groups = useMemo(
    () => [
      {
        key: "qualification" as const,
        title: "Qualification",
        items: [
          { label: "10th Pass", value: "10th Pass" },
          { label: "12th Pass", value: "12th Pass" },
          { label: "Graduate", value: "Graduate" },
          { label: "Post Graduate", value: "Post Graduate" },
        ],
      },
      {
        key: "category" as const,
        title: "Category",
        items: [
          { label: "Central Govt", value: "Central Govt" },
          { label: "State Govt", value: "State Govt" },
          { label: "PSU", value: "PSU" },
        ],
      },
      {
        key: "sector" as const,
        title: "Sector",
        items: [
          { label: "Defense", value: "Defense" },
          { label: "IT & Tech", value: "IT & Tech" },
          { label: "Banking", value: "Banking" },
          { label: "Teaching", value: "Teaching" },
          { label: "Railways", value: "Railways" },
        ],
      },
    ],
    []
  );

  const onToggle = (groupKey: FilterKey, value: string) => {
    setSelected((prev) => {
      const arr = prev[groupKey];
      const exists = arr.includes(value);
      return {
        ...prev,
        [groupKey]: exists
          ? arr.filter((x) => x !== value)
          : [...arr, value],
      };
    });
  };

  const clearAll = () =>
    setSelected({ qualification: [], category: [], sector: [] });

  const content = (
    <>
      {!embeddedInDrawer && (
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <SlidersHorizontal
              className="h-5 w-5 text-slate-700"
              strokeWidth={2}
            />
            <h3 className="text-lg font-bold text-slate-900">Filters</h3>
          </div>
          <button
            type="button"
            onClick={clearAll}
            className="text-sm font-semibold text-[#135BEC] transition hover:underline"
          >
            Clear All
          </button>
        </div>
      )}
      {groups.map((g) => (
        <FilterGroup
          key={g.key}
          title={g.title}
          items={g.items}
          selected={selected[g.key]}
          onToggle={(val) => onToggle(g.key, val)}
        />
      ))}
      <WhatsAppCard />
    </>
  );

  return <aside className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">{content}</aside>;
}
