import { MarketData } from "@/components/dashboard/market-data";
import { OrderBook } from "@/components/dashboard/order-book";
import { RecentTrades } from "@/components/dashboard/recent-trades";
import { TradingChart } from "@/components/dashboard/trading-chart";
import { TradingPanel } from "@/components/dashboard/trading-panel";
import { Card } from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      <div className="col-span-1 flex flex-col gap-4 lg:col-span-3">
        <OrderBook />
        <RecentTrades />
      </div>
      <div className="col-span-1 flex flex-col gap-4 lg:col-span-6">
        <Card>
          <TradingChart />
        </Card>
        <MarketData />
      </div>
      <div className="col-span-1 lg:col-span-3">
        <TradingPanel />
      </div>
    </div>
  );
}
