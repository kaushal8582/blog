import CategoryCardsRow from "@/components/CategoryCard";
import HeroSearch from "@/components/HeroSearch";
import LatestJobs from "@/components/LatestJob";
import RecentResultsCard from "@/components/RecentResultCard";
import ScrollingTicker from "@/components/ScrollingTicker";
import TelegramCTA from "@/components/TelegramCta";
import TrendingAlertsCard from "@/components/TrendingAlert";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white pb-10">
      <ScrollingTicker />
      <HeroSearch />
      <CategoryCardsRow />
      <div className="mx-auto max-w-[1280px] px-4 pb-12 pt-6 sm:px-6 sm:pt-8 lg:px-8 lg:pt-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <LatestJobs />
          </div>
          <div className="space-y-4 lg:col-span-4 lg:space-y-6">
            <TrendingAlertsCard />
            <RecentResultsCard />
          </div>
        </div>
      </div>

    <TelegramCTA/>

    </main>
  );
}
