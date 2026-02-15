"use client";

interface FilterItem {
  label: string;
  value: string;
}

interface FilterGroupProps {
  title: string;
  items: FilterItem[];
  selected: string[];
  onToggle: (value: string) => void;
}

export default function FilterGroup({
  title,
  items,
  selected,
  onToggle,
}: FilterGroupProps) {
  return (
    <div className="mt-6">
      <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
        {title}
      </p>
      <div className="mt-4 space-y-3">
        {items.map((it) => {
          const isChecked = selected.includes(it.value);
          return (
            <label
              key={it.value}
              className="flex cursor-pointer items-center gap-3"
            >
              <input
                type="checkbox"
                checked={isChecked}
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
