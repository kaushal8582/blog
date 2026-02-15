"use client";

import React, { useMemo, useState } from "react";
import CategoryFilter from "./component/CategoryFilter";
import ExamList from "./component/ExamList";
import ExamSummaryCard from "./component/ExamSummaryCard";
import Pagination from "./component/Pagination";
import ReminderCard from "./component/ReminderCard";
import Topbar from "./component/Topbar";
import type { ExamItem } from "./component/type";

export default function ExamsPage() {
  const [view, setView] = useState<"list" | "calendar">("list");

  const items = useMemo<ExamItem[]>(
    () => [
      {
        id: "1",
        title: "UPSC Civil Services Prelims 2024",
        org: "Union Public Service Commission (Central Govt)",
        badge: "APPLICATION OPEN",
        logoText: "UPSC",
        dateLeft: "May 26, 2024",
        dateMid: "Last Date: Mar 05, 2024",
        dateRight: "All India",
      },
      {
        id: "2",
        title: "SSC CGL Tier-II (Mains)",
        org: "Staff Selection Commission",
        badge: "ADMIT CARD OUT",
        logoText: "SSC",
        metaLeft: "Feb 18, 2024",
        metaRight: "Status: Active",
      },
      {
        id: "3",
        title: "SBI Junior Associate (Clerk)",
        org: "State Bank of India",
        badge: "RESULT DECLARED",
        logoText: "SBI",
        metaLeft: "Jan 12, 2024",
        metaRight: "Selection List Available",
      },
      {
        id: "4",
        title: "RRB ALP Recruitment 2024",
        org: "Railway Recruitment Board",
        badge: "APPLICATION OPEN",
        logoText: "RRB",
        dateLeft: "July - Aug 2024",
        dateMid: "Last Date: Feb 19, 2024",
      },
    ],
    []
  );

  return (
    <div className="min-h-screen w-full bg-[#F8FAFC]">
      <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
        <Topbar view={view} onChangeView={setView} />

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                Upcoming Exams (24)
              </h2>
              <CategoryFilter />
            </div>

            <div className="mt-4">
              {view === "list" ? (
                <ExamList items={items} />
              ) : (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-600">
                  Calendar view placeholder (you can add full calendar later).
                </div>
              )}
            </div>

            <Pagination />
          </div>

          <div className="space-y-6 lg:col-span-4">
            <ReminderCard />
            <ExamSummaryCard />
          </div>
        </div>
      </div>
    </div>
  );
}
