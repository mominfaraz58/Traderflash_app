"use client"

import * as React from "react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs"
import Image from "next/image"

const chartData = [
  { time: "10:00", value: [200, 300] },
  { time: "10:05", value: [250, 350] },
  { time: "10:10", value: [280, 320] },
  { time: "10:15", value: [270, 400] },
  { time: "10:20", value: [300, 420] },
  { time: "10:25", value: [320, 450] },
  { time: "10:30", value: [310, 430] },
  { time: "10:35", value: [330, 460] },
  { time: "10:40", value: [350, 480] },
  { time: "10:45", value: [340, 470] },
]

const chartConfig = {
  price: {
    label: "Price",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

export function TradingChart() {
  return (
      <>
        <CardHeader>
            <div className="flex items-start justify-between">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <Image src="https://placehold.co/32x32/1E1E1E/FFFFFF?text=B" width={32} height={32} alt="Bitcoin logo" className="rounded-full" data-ai-hint="bitcoin logo" />
                        <CardTitle className="font-headline text-2xl">BTC/USD</CardTitle>
                    </div>
                    <CardDescription className="text-2xl font-bold font-mono text-foreground">$68,132.45</CardDescription>
                    <p className="text-sm text-green-500">+1,234.56 (+2.5%) Today</p>
                </div>
                <Tabs defaultValue="1h">
                    <TabsList>
                        <TabsTrigger value="1m">1m</TabsTrigger>
                        <TabsTrigger value="5m">5m</TabsTrigger>
                        <TabsTrigger value="1h">1h</TabsTrigger>
                        <TabsTrigger value="1d">1d</TabsTrigger>
                    </TabsList>
                </Tabs>
            </div>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[250px] w-full">
            <BarChart accessibilityLayer data={chartData}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="time"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                tickFormatter={(value) => value.slice(0, 5)}
              />
              <YAxis
                orientation="right"
                tickLine={false}
                axisLine={false}
                tickMargin={10}
                domain={['dataMin - 100', 'dataMax + 100']}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="line" />}
              />
              <Bar dataKey="value" fill="var(--color-price)" radius={2} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </>
  )
}
