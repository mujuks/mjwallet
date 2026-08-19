import PortfolioCard from "@/components/dashboard/portfolio-card";
import WalletCard from "@/components/dashboard/wallet-card";
import QuickActions from "@/components/dashboard/quick-actions";
import RecentTransactions from "@/components/dashboard/recent-transactions";
import ExchangeRateWidget from "@/components/dashboard/exchange-rate-widget";
import AnalyticsSummary from "@/components/dashboard/analytics-summary";
import { AIAssistant } from "@/components/ai/ai-assistant";
import { Currency } from "@/types";

export default function DashboardPage() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <PortfolioCard />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <WalletCard currency={Currency.KES} balance={125450} pendingBalance={27250} index={0} />
        <WalletCard currency={Currency.USD} balance={850.75} pendingBalance={0} index={1} />
      </div>

      <QuickActions />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentTransactions />
        </div>
        <div className="space-y-6">
          <ExchangeRateWidget />
          <AnalyticsSummary />
        </div>
      </div>

      <AIAssistant />
    </div>
  );
}
