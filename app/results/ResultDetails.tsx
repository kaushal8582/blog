"use client";

import React from "react";
import CutOfSummary from "./component/result-details/CutOfSummary";
import HeroHeader from "./component/result-details/HeroHeader";
import HowToCheck from "./component/result-details/HowToCheck";
import NoteCard from "./component/result-details/NoteCard";
import PageShell from "./component/result-details/PageShell";
import Sidebar from "./component/result-details/Sidebar";

export default function ResultDetailsPage() {
  return (
    <PageShell
      header={<HeroHeader />}
      left={
        <>
          <HowToCheck />
          <CutOfSummary />
          <NoteCard />
        </>
      }
      right={<Sidebar />}
    />
  );
}
