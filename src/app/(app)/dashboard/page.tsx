import { MarketData } from "@/components/dashboard/market-data";
import { TradingChart } from "@/components/dashboard/trading-chart";
import { TradingPanel } from "@/components/dashboard/trading-panel";
import { Card } from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="col-span-1 flex flex-col gap-6 lg:col-span-8">
        <Card>
          <TradingChart />
        </Card>
        <MarketData />
      </div>
      <div className="col-span-1 lg:col-span-4">
        <TradingPanel />
      </div>
    </div>
  );
}
