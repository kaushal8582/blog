"use client";

import SectionHeader from "./SectionHeader";
import JobCard from "./JobCard";

const jobs = [
  {
    title: "Assistant Manager (Grade A) Recruitment 2024",
    org: "National Housing Bank (NHB)",
    vacancies: "45 Vacancies",
    lastDate: "15 Oct 2024",
    badge: "NEW" as const,
    type: "bank" as const,
  },
  {
    title: "Combined Graduate Level (CGL) Exam 2024",
    org: "Staff Selection Commission (SSC)",
    vacancies: "17,727 Vacancies",
    lastDate: "08 Oct 2024",
    badge: "FEATURED" as const,
    type: "ssc" as const,
  },
  {
    title: "Post Graduate Teacher (PGT) Selection",
    org: "DSSSB, Govt of NCT Delhi",
    vacancies: "2,341 Vacancies",
    lastDate: "Tomorrow",
    badge: "ENDING SOON" as const,
    type: "teacher" as const,
  },
  {
    title: "Clerical Cadre Recruitment Phase IX",
    org: "IBPS (Public Sector Banks)",
    vacancies: "6,000+ Vacancies",
    lastDate: "21 Oct 2024",
    badge: "NEW" as const,
    type: "bank" as const,
  },
];

export default function LatestJobs() {
  return (
    <div className="space-y-4 sm:space-y-5">
      <SectionHeader title="Latest Jobs" actionText="View All" />

      <div className="space-y-3 sm:space-y-4">
        {jobs.map((j) => (
          <JobCard key={j.title} {...j} />
        ))}
      </div>
    </div>
  );
}
