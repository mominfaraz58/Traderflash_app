import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const asks = [
    { price: 68135.50, amount: 0.1, total: 6813.55 },
    { price: 68136.00, amount: 0.2, total: 13627.20 },
    { price: 68136.50, amount: 0.05, total: 3406.83 },
    { price: 68137.00, amount: 0.3, total: 20441.10 },
    { price: 68137.50, amount: 0.15, total: 10220.63 },
];

const bids = [
    { price: 68132.00, amount: 0.12, total: 8175.84 },
    { price: 68131.50, amount: 0.25, total: 17032.88 },
    { price: 68131.00, amount: 0.08, total: 5450.48 },
    { price: 68130.50, amount: 0.4, total: 27252.20 },
    { price: 68130.00, amount: 0.2, total: 13626.00 },
];

export function OrderBook() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-lg">Order Book</CardTitle>
      </CardHeader>
      <CardContent className="pr-0">
        <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="bids">Bids</TabsTrigger>
            </TabsList>
            <TabsContent value="all" className="space-y-4">
                <div>
                    <h3 className="text-sm font-medium text-red-500 px-6">Asks</h3>
                    <OrderTable data={asks} type="ask" />
                </div>
                <div>
                    <h3 className="text-sm font-medium text-green-500 px-6">Bids</h3>
                    <OrderTable data={bids} type="bid" />
                </div>
            </TabsContent>
             <TabsContent value="bids">
                 <h3 className="text-sm font-medium text-green-500 px-6">Bids</h3>
                 <OrderTable data={bids} type="bid" />
            </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

function OrderTable({ data, type }: { data: typeof bids, type: 'bid' | 'ask' }) {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead className="w-[100px] text-xs">Price (USD)</TableHead>
                    <TableHead className="w-[100px] text-xs text-right">Amount (BTC)</TableHead>
                    <TableHead className="w-[100px] text-xs text-right">Total (USD)</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {data.map((order, index) => (
                    <TableRow key={index} className="relative">
                        <TableCell className={`text-xs font-mono ${type === 'ask' ? 'text-red-500' : 'text-green-500'}`}>
                            {order.price.toFixed(2)}
                        </TableCell>
                        <TableCell className="text-xs text-right font-mono">{order.amount.toFixed(3)}</TableCell>
                        <TableCell className="text-xs text-right font-mono">{order.total.toLocaleString()}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}
