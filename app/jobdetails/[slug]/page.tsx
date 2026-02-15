import { notFound } from "next/navigation";
import { getJobBySlug } from "@/lib/jobs-api";
import EligibilityCard from "../component/EligilibilityCard";
import FAQCard from "../component/FAQCard";
import HeaderHeroCard from "../component/HeaderHeroCard";
import HowToApplyCard from "../component/HowToApplyCard";
import PageShell from "../component/PageShell";
import QuickSummaryCard from "../component/QuickSummaryCard";
import SelectionProcessCard from "../component/SectionProcessCard";
import SideBar from "../component/SideBar";

interface ExamDetailsPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ExamDetailsPage({ params }: ExamDetailsPageProps) {
  const { slug } = await params;
  let job;
  try {
    job = await getJobBySlug(slug);
  } catch {
    notFound();
  }
  return (
    <PageShell
      left={
        <>
          <HeaderHeroCard job={job} />
          <QuickSummaryCard job={job} />
          <EligibilityCard job={job} />
          <SelectionProcessCard />
          <HowToApplyCard job={job} />
          <FAQCard />
        </>
      }
      right={<SideBar job={job} />}
    />
  );
}
