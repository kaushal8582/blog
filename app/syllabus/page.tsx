"use client";

import React, { useMemo } from "react";
import CTARequestCard from "./component/CTARequestCard";
import HeroSearch from "./component/HeroSearch";
import MajorCategoryGrid from "./component/MajorCategoryGrid";
import OtherCategoryRow from "./component/OtherCategoryRow";
import PageShell from "./component/PageSheel";
import RecentUpdatesCard from "./component/RecentUpdatesCard";
import SectionHeader from "./component/SectionHeader";
import SubscribeMiniCard from "./component/SubscribeMiniCard";
import type { MajorCategory, OtherCategory, RecentUpdate } from "./component/types";

export default function SyllabusPage() {
  const major = useMemo<MajorCategory[]>(
    () => [
      {
        id: "1",
        title: "UPSC CSE",
        subtitle: "Civil Services, NDA, CDS, CMS, and IES exam patterns.",
        filesCount: 24,
        tone: "orange",
      },
      {
        id: "2",
        title: "SSC Exams",
        subtitle: "CGL, CHSL, MTS, Stenographer, and GD Constable.",
        filesCount: 42,
        tone: "blue",
      },
      {
        id: "3",
        title: "Banking & Insurance",
        subtitle: "IBPS PO/Clerk, SBI PO, RBI Grade B, and LIC AAO.",
        filesCount: 18,
        tone: "green",
      },
      {
        id: "4",
        title: "Railways (RRB)",
        subtitle: "NTPC, ALP, Group D, and RRB JE Technical exams.",
        filesCount: 12,
        tone: "red",
      },
    ],
    []
  );

  const recent = useMemo<RecentUpdate[]>(
    () => [
      {
        id: "1",
        tag: "REVISED",
        title: "SSC CHSL 2024 Tier-1 & Tier-2 Revised Syllabus PDF",
        meta: "2.4 MB",
        time: "2h ago",
      },
      {
        id: "2",
        tag: "NEW UPDATE",
        title: "IBPS PO Main Exam 2024 Detailed Sectional Pattern",
        meta: "1.8 MB",
        time: "5h ago",
      },
      {
        id: "3",
        tag: "TRENDING",
        title: "UPSC CSE Mains 2024 Optional Subjects Syllabus",
        meta: "5.2 MB",
        time: "Yesterday",
      },
      {
        id: "4",
        tag: "UPDATED",
        title: "RRB NTPC CBT 2 Mathematics Full Pattern",
        meta: "0.9 MB",
        time: "Oct 24",
      },
    ],
    []
  );

  const other = useMemo<OtherCategory[]>(
    () => [
      { id: "1", title: "Teaching (CTET/STET)", meta: "8 Exam Patterns" },
      { id: "2", title: "Defence (Police/Army)", meta: "15 Exam Patterns" },
    ],
    []
  );

  return (
    <PageShell>
      <HeroSearch />

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <SectionHeader
            title="Major Exam Categories"
            actionText="View All Categories"
          />
          <MajorCategoryGrid items={major} />

          <SectionHeader title="Other Categories" accent={false} />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <OtherCategoryRow item={other[0]} icon="edu" />
            <OtherCategoryRow item={other[1]} icon="def" />
          </div>
        </div>

        <div className="space-y-6 lg:col-span-4">
          <RecentUpdatesCard items={recent} />
          <SubscribeMiniCard />
        </div>
      </div>

      <div className="mt-10">
        <CTARequestCard />
      </div>
    </PageShell>
  );
}
