import React from "react";

type Item = { label: string; value: string };

type Props = {
  title: string;
  items: Item[];
  selected: string[];
  onToggle: (val: string) => void;
};

export function FilterGroup({ title, items, selected, onToggle }: Props) {
  return (
    <div className="mt-6">
      <p className="text-[12px] font-extrabold tracking-[1.6px] uppercase text-slate-400">
        {title}
      </p>

      <div className="mt-4 space-y-3">
        {items.map((it) => {
          const checked = selected.includes(it.value);
          return (
            <label key={it.value} className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={checked}
                onChange={() => onToggle(it.value)}
                className="h-4 w-4 rounded border-slate-300 text-[#135BEC] focus:ring-[#135BEC]"
              />
              <span className="text-slate-700">{it.label}</span>
            </label>
          );
        })}
      </div>
    </div>
  );
}
