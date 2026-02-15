import React from "react";
import MajorCategoryCard from "./MajorCategoryCard";
import type { MajorCategory } from "./types";

export default function MajorCategoryGrid({ items }: { items: MajorCategory[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {items.map((it) => (
        <MajorCategoryCard key={it.id} item={it} />
      ))}
    </div>
  );
}
