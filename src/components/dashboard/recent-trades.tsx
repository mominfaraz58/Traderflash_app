import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const trades = [
  { time: "10:45:12", price: 68132.45, amount: 0.05, type: "buy" as const },
  { time: "10:45:10", price: 68132.50, amount: 0.1, type: "sell" as const },
  { time: "10:45:05", price: 68132.40, amount: 0.02, type: "buy" as const },
  { time: "10:45:01", price: 68132.45, amount: 0.3, type: "buy" as const },
  { time: "10:44:58", price: 68132.55, amount: 0.15, type: "sell" as const },
  { time: "10:44:55", price: 68132.50, amount: 0.08, type: "sell" as const },
];

export function RecentTrades() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-lg">Recent Trades</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-1/3 text-xs">Time</TableHead>
              <TableHead className="w-1/3 text-xs text-right">Price (USD)</TableHead>
              <TableHead className="w-1/3 text-xs text-right">Amount (BTC)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {trades.map((trade, index) => (
              <TableRow key={index}>
                <TableCell className="text-xs font-mono">{trade.time}</TableCell>
                <TableCell className={`text-xs text-right font-mono ${trade.type === 'buy' ? 'text-green-500' : 'text-red-500'}`}>
                  {trade.price.toFixed(2)}
                </TableCell>
                <TableCell className="text-xs text-right font-mono">{trade.amount.toFixed(4)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
