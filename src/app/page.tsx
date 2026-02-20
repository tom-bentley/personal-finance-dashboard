import AIBanner from "@/components/AIBanner";
import PageHeader from "@/components/PageHeader";
import MetricCards from "@/components/MetricCards";
import SpendingChart from "@/components/SpendingChart";
import AIInsights from "@/components/AIInsights";
import TransactionsTable from "@/components/TransactionsTable";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col gap-10 px-12 py-8">
      <AIBanner />
      <PageHeader />
      <MetricCards />
      <div className="flex w-full gap-4">
        <SpendingChart />
        <AIInsights />
      </div>
      <TransactionsTable />
    </div>
  );
}
