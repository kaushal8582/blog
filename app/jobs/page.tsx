"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { SlidersHorizontal, X } from "lucide-react";
import FilterSidebar from "./component/FilterSidebar";
import JobListCard from "./component/JobListCard";
import ListHeader from "./component/ListHeader";
import Pagination from "./component/Pagination";
import { getJobs, type Job } from "@/lib/jobs-api";

const LIMIT = 10;
const JOB_CATEGORIES = ["Central Government", "State Government", "PSU", "Banking", "Railway"];

function formatDate(s: string | undefined | null): string {
  if (!s) return "—";
  const d = new Date(s);
  return isNaN(d.getTime()) ? "—" : d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function jobToCardProps(job: Job) {
  const org = typeof job.organization === "object" && job.organization ? job.organization : null;
  const logoText = org?.shortName || (org as { name?: string })?.name?.slice(0, 3).toUpperCase() || "—";
  const deadline = job.applicationDeadline ? new Date(job.applicationDeadline) : null;
  const now = new Date();
  const closed = deadline ? deadline < now : false;
  const deadlineDanger = deadline && deadline >= now && (deadline.getTime() - now.getTime()) < 7 * 24 * 60 * 60 * 1000;
  const pay = job.feeStructure?.genObcEws ? `₹ ${job.feeStructure.genObcEws}` : job.feeStructure?.scStPh ? `₹ ${job.feeStructure.scStPh}` : "—";
  return {
    logoText,
    title: job.title,
    vacancies: job.totalVacancies != null ? job.totalVacancies.toLocaleString("en-IN") : "—",
    pay,
    qualification: "—",
    chip: job.jobCategory?.toUpperCase?.()?.replace(/\s+/g, " ") || "JOB",
    deadlineLabel: "Last Date",
    deadlineValue: formatDate(job.applicationDeadline),
    deadlineDanger,
    statusLabel: "Status",
    statusValue: closed ? "Application Closed" : "Application Open",
    closed,
    slug: job.slug,
  };
}

export default function JobsPage() {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const [filterOpen, setFilterOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [jobCategory, setJobCategory] = useState("");

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["jobs", "PUBLISHED", jobCategory, page, LIMIT],
    queryFn: () =>
      getJobs({
        status: "PUBLISHED",
        page,
        limit: LIMIT,
        jobCategory: jobCategory || undefined,
      }),
  });

  const jobs = data?.data ?? [];
  const total = data?.total ?? 0;

  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {!isDesktop && (
          <div className="mb-4 flex items-center justify-between sm:mb-6">
            <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">Jobs</h1>
            <button
              type="button"
              onClick={() => setFilterOpen(true)}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
            >
              <SlidersHorizontal className="h-5 w-5" strokeWidth={2} />
              Filters
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {isDesktop && (
            <aside className="lg:col-span-4 xl:col-span-3">
              <div className="sticky top-[81px] space-y-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
                  <h3 className="text-lg font-bold text-slate-900">Category</h3>
                  <select
                    value={jobCategory}
                    onChange={(e) => {
                      setJobCategory(e.target.value);
                      setPage(1);
                    }}
                    className="mt-3 w-full h-11 rounded-xl border border-slate-200 px-4 text-slate-700"
                  >
                    <option value="">All</option>
                    {JOB_CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <FilterSidebar embeddedInDrawer={false} />
              </div>
            </aside>
          )}

          <div className="min-w-0 lg:col-span-8 xl:col-span-9">
            <ListHeader total={total} />
            {isLoading && <p className="mt-4 text-slate-500">Loading jobs…</p>}
            {isError && (
              <p className="mt-4 text-red-600">{(error as Error)?.message ?? "Failed to load jobs."}</p>
            )}
            {!isLoading && !isError && (
              <>
                <div className="mt-4 space-y-4 sm:mt-6 sm:space-y-5">
                  {jobs.length === 0 ? (
                    <p className="text-slate-500">No jobs found.</p>
                  ) : (
                    jobs.map((job) => <JobListCard key={job._id} {...jobToCardProps(job)} />)
                  )}
                </div>
                {total > 0 && (
                  <div className="mt-6 sm:mt-8">
                    <Pagination
                      page={page}
                      limit={LIMIT}
                      total={total}
                      onPageChange={setPage}
                    />
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {!isDesktop && filterOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/50"
            aria-hidden
            onClick={() => setFilterOpen(false)}
          />
          <div
            className="fixed inset-y-0 right-0 z-50 w-full max-w-sm overflow-y-auto bg-white shadow-xl"
            role="dialog"
            aria-modal="true"
            aria-label="Filters"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-4">
              <h2 className="text-lg font-bold text-slate-900">Filters</h2>
              <button
                type="button"
                onClick={() => setFilterOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100"
                aria-label="Close filters"
              >
                <X className="h-5 w-5" strokeWidth={2} />
              </button>
            </div>
            <div className="p-4 pb-8 space-y-4">
              <div>
                <h3 className="font-bold text-slate-900">Category</h3>
                <select
                  value={jobCategory}
                  onChange={(e) => {
                    setJobCategory(e.target.value);
                    setPage(1);
                    setFilterOpen(false);
                  }}
                  className="mt-2 w-full h-11 rounded-xl border border-slate-200 px-4 text-slate-700"
                >
                  <option value="">All</option>
                  {JOB_CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <FilterSidebar embeddedInDrawer />
            </div>
          </div>
        </>
      )}
    </main>
  );
}
