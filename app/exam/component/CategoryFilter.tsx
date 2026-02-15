import React from "react";
import { ChevronDown } from "lucide-react";

export default function CategoryFilter() {
  return (
    <div className="flex items-center gap-2 text-slate-600">
      <select
        className="h-11 rounded-xl border border-transparent bg-transparent px-2 font-medium outline-none"
        aria-label="Filter by category"
      >
        <option>All Categories</option>
        <option>UPSC</option>
        <option>SSC</option>
        <option>Banking</option>
        <option>Railways</option>
      </select>
      <ChevronDown size={16} className="text-slate-400" />
    </div>
  );
}
