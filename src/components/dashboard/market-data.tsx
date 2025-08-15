import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from "next/image";

const coins = [
    { name: "Bitcoin", symbol: "BTC", price: 68132.45, change: "+2.5%", icon: "/icons/btc.svg", dataAiHint: "bitcoin logo" },
    { name: "Ethereum", symbol: "ETH", price: 3450.91, change: "+4.1%", icon: "/icons/eth.svg", dataAiHint: "ethereum logo" },
    { name: "Solana", symbol: "SOL", price: 150.23, change: "-1.2%", icon: "/icons/sol.svg", dataAiHint: "solana logo" },
    { name: "Dogecoin", symbol: "DOGE", price: 0.158, change: "+8.7%", icon: "/icons/doge.svg", dataAiHint: "dogecoin logo" },
    { name: "Cardano", symbol: "ADA", price: 0.45, change: "+0.5%", icon: "/icons/ada.svg", dataAiHint: "cardano logo" },
    { name: "Ripple", symbol: "XRP", price: 0.52, change: "-0.8%", icon: "/icons/xrp.svg", dataAiHint: "ripple logo" },
];

function CryptoIcon({ symbol }: { symbol: string }) {
    const iconPath = `/crypto-icons/${symbol.toLowerCase()}.svg`;
    return <img src={iconPath} alt={`${symbol} icon`} className="h-6 w-6" onError={(e) => { e.currentTarget.src = 'https://placehold.co/24x24.png'; }} />
}

export function MarketData() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Markets</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="favorites">Favorites</TabsTrigger>
            <TabsTrigger value="top-gainers">Top Gainers</TabsTrigger>
            <TabsTrigger value="top-losers">Top Losers</TabsTrigger>
          </TabsList>
          <TabsContent value="all">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Asset</TableHead>
                  <TableHead className="text-right">Price</TableHead>
                  <TableHead className="text-right">24h Change</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {coins.map((coin) => (
                  <TableRow key={coin.symbol}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                         <div className="w-8 h-8 flex items-center justify-center">
                            <Image src={`https://placehold.co/32x32/1E1E1E/FFFFFF?text=${coin.symbol.charAt(0)}`} width={32} height={32} alt={`${coin.name} logo`} className="rounded-full" data-ai-hint={coin.dataAiHint} />
                        </div>
                        <div>
                          <div className="font-medium">{coin.name}</div>
                          <div className="text-sm text-muted-foreground">{coin.symbol}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-right font-mono">${coin.price.toLocaleString()}</TableCell>
                    <TableCell className="text-right">
                        <Badge variant={coin.change.startsWith('+') ? "default" : "destructive"} className={coin.change.startsWith('+') ? "bg-green-500/20 text-green-700" : "bg-red-500/20 text-red-700"}>
                            {coin.change}
                        </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>
          <TabsContent value="favorites">
            <p className="text-center py-8 text-muted-foreground">Your favorite assets will appear here.</p>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
