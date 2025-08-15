import { AssetsTable } from "@/components/portfolio/assets-table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, ArrowUpRight, ArrowDownRight } from "lucide-react";

export default function PortfolioPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">Portfolio</h1>
        <p className="text-muted-foreground">Your crypto assets at a glance.</p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Total Balance</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold font-headline">$12,189.45</div>
          <p className="text-xs text-muted-foreground">+20.1% from last month</p>
          <div className="mt-4 flex gap-2">
            <Button>
                <ArrowUpRight className="mr-2 h-4 w-4" /> Deposit
            </Button>
            <Button variant="outline">
                <ArrowDownRight className="mr-2 h-4 w-4" /> Withdraw
            </Button>
          </div>
        </CardContent>
      </Card>

      <AssetsTable />
    </div>
  );
}
