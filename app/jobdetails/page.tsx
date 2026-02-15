import Link from "next/link";

export default function ExamListPage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC]">
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Exams
        </h1>
        <p className="mt-2 text-slate-600">
          Browse exam notifications, syllabus and results. Click &quot;View
          Details&quot; on any job from the Jobs page to see full exam details.
        </p>
        <div className="mt-8">
          <Link
            href="/jobs"
            className="inline-flex items-center gap-2 rounded-xl bg-[#135BEC] px-5 py-3 font-semibold text-white transition hover:opacity-95"
          >
            Go to Jobs
          </Link>
        </div>
      </div>
    </main>
  );
}
