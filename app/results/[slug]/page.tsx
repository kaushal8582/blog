import ResultDetails from "../ResultDetails";

interface ResultDetailsPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ResultDetailsRoute({
  params,
}: ResultDetailsPageProps) {
  await params; // use slug when you need dynamic data per result
  return <ResultDetails />;
}
