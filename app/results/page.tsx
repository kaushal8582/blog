"use client";

import React, { useMemo } from "react";
import AppPromoCard from "./component/AppPromoCard";
import FilterPannel from "./component/FilterPannel";
import LoadMoreButton from "./component/LoadMoreButton";
import ResultCard from "./component/ResultCard";
import ResultHeader from "./component/ResultHeader";
import ResultLayout from "./component/ResultLayout";
import QuickResourceCard from "./component/QuickResourceCard";
import TrendingCardNow from "./component/TrendingCardNow";
import type { ResultItem } from "./component/types";

export default function ResultsPage() {
  const results = useMemo<ResultItem[]>(
    () => [
      {
        id: "1",
        tags: [
          { label: "RRB", tone: "blue" },
          { label: "RELEASED", tone: "green" },
        ],
        title: "RRB NTPC 2023 Phase 1 Result",
        metaLeft: "Jan 15, 2024",
        metaRight: "35,000+ Vacancies",
        actions: [
          { label: "Cut-off Marks", variant: "outline" },
          { label: "Check Result", variant: "primary" },
        ],
        slug: "rrb-ntpc-2023-phase-1",
      },
      {
        id: "2",
        tags: [
          { label: "UPSC", tone: "blue" },
          { label: "INTERVIEW LIST OUT", tone: "gray" },
        ],
        title: "UPSC Civil Services (Mains) 2023 Result",
        metaLeft: "Jan 12, 2024",
        metaRight: "Roll Number List (PDF)",
        actions: [{ label: "Check Result", variant: "primary" }],
        slug: "upsc-civil-services-mains-2023",
      },
      {
        id: "3",
        tags: [
          { label: "SSC", tone: "blue" },
          { label: "FINAL MERIT LIST", tone: "orange" },
        ],
        title: "SSC CGL Tier II Final Results 2022",
        metaLeft: "Jan 08, 2024",
        metaRight: "Archives Available",
        actions: [{ label: "Check Result", variant: "primary" }],
        slug: "ssc-cgl-tier-ii-2022",
      },
      {
        id: "4",
        tags: [
          { label: "IBPS", tone: "blue" },
          { label: "RELEASED", tone: "green" },
        ],
        title: "IBPS PO Mains Score Card 2023",
        metaLeft: "Jan 05, 2024",
        metaRight: "Scorecard Out",
        actions: [{ label: "View Score", variant: "primary" }],
        slug: "ibps-po-mains-2023",
      },
    ],
    []
  );

  return (
    <ResultLayout
      left={<FilterPannel />}
      center={
        <>
          <ResultHeader />
          {results.map((r) => (
            <ResultCard key={r.id} item={r} />
          ))}
          <LoadMoreButton />
        </>
      }
      right={
        <>
          <TrendingCardNow />
          <QuickResourceCard />
          <AppPromoCard />
        </>
      }
    />
  );
}
