import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal } from "lucide-react";
import Image from "next/image";

const assets = [
    { name: "Bitcoin", symbol: "BTC", balance: 0.5, value: 34066.23, change: "+2.5%", icon: "/icons/btc.svg", dataAiHint: "bitcoin logo" },
    { name: "Ethereum", symbol: "ETH", balance: 10, value: 34509.10, change: "+4.1%", icon: "/icons/eth.svg", dataAiHint: "ethereum logo" },
    { name: "Solana", symbol: "SOL", balance: 100, value: 15023.00, change: "-1.2%", icon: "/icons/sol.svg", dataAiHint: "solana logo" },
];

export function AssetsTable() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Your Assets</CardTitle>
                <CardDescription>A list of your crypto holdings.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Asset</TableHead>
                            <TableHead>Balance</TableHead>
                            <TableHead className="text-right">Value (USD)</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {assets.map((asset) => (
                            <TableRow key={asset.symbol}>
                                <TableCell>
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 flex items-center justify-center">
                                            <Image src={`https://placehold.co/32x32/1E1E1E/FFFFFF?text=${asset.symbol.charAt(0)}`} width={32} height={32} alt={`${asset.name} logo`} className="rounded-full" data-ai-hint={asset.dataAiHint} />
                                        </div>
                                        <div>
                                            <div className="font-medium">{asset.name}</div>
                                            <div className="text-sm text-muted-foreground">{asset.symbol}</div>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div>{asset.balance} {asset.symbol}</div>
                                    <div className={`text-sm ${asset.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>{asset.change}</div>
                                </TableCell>
                                <TableCell className="text-right font-mono">${asset.value.toLocaleString()}</TableCell>
                                <TableCell className="text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent>
                                            <DropdownMenuItem>Trade</DropdownMenuItem>
                                            <DropdownMenuItem>Deposit</DropdownMenuItem>
                                            <DropdownMenuItem>Withdraw</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}
