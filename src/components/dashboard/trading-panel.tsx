import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "../ui/separator";

export function TradingPanel() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Trade</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="buy" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="buy">Buy</TabsTrigger>
            <TabsTrigger value="sell">Sell</TabsTrigger>
          </TabsList>
          <TabsContent value="buy">
            <TradeForm type="Buy" />
          </TabsContent>
          <TabsContent value="sell">
            <TradeForm type="Sell" />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

function TradeForm({ type }: { type: 'Buy' | 'Sell' }) {
    return (
        <div className="space-y-4 pt-4">
            <RadioGroup defaultValue="market" className="flex">
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="market" id="market" />
                    <Label htmlFor="market">Market</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="limit" id="limit" />
                    <Label htmlFor="limit">Limit</Label>
                </div>
            </RadioGroup>
            
            <div className="space-y-2">
                <Label htmlFor="price">Price (USD)</Label>
                <Input id="price" type="number" placeholder="Market price" />
            </div>

            <div className="space-y-2">
                <Label htmlFor="amount">Amount (BTC)</Label>
                <Input id="amount" type="number" placeholder="0.00" />
            </div>

            <Separator />
            
            <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Available</span>
                    <span>$2,340.50</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Fee (0.1%)</span>
                    <span>$6.81</span>
                </div>
                <div className="flex justify-between font-medium">
                    <span className="text-foreground">Total</span>
                    <span>$6,813.24</span>
                </div>
            </div>

            <Button className={`w-full font-headline ${type === 'Buy' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'}`}>
                {type} BTC
            </Button>
        </div>
    )
}
