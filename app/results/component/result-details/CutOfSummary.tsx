"use client";

import React, { useMemo } from "react";
import { BarChart3 } from "lucide-react";
import SectionTitle from "./SectionTitle";
import CutoffTable from "./CutOfTable";
import type { CutoffRow } from "./types";

export default function CutoffSummary() {
  const rows = useMemo<CutoffRow[]>(
    () => [
      { category: "General (UR)", cutoff: "150.04936", candidates: "13,133" },
      { category: "OBC", cutoff: "145.93735", candidates: "21,217" },
      { category: "EWS", cutoff: "143.44441", candidates: "11,105" },
      { category: "SC", cutoff: "126.68213", candidates: "14,116" },
      { category: "ST", cutoff: "118.16655", candidates: "6,032" },
    ],
    []
  );

  return (
    <div className="space-y-4">
      <SectionTitle title="Cut-off Marks Summary" icon={<BarChart3 size={18} />} />
      <CutoffTable rows={rows} />
    </div>
  );
}
