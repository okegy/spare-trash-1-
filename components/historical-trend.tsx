"use client"

import { Card } from "@/components/ui/card"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

export default function HistoricalTrend() {
  const data = [
    { month: "Jan", cost: 2400 },
    { month: "Feb", cost: 2210 },
    { month: "Mar", cost: 2290 },
    { month: "Apr", cost: 2000 },
    { month: "May", cost: 2181 },
    { month: "Jun", cost: 2500 },
  ]

  return (
    <Card className="glow-border p-6">
      <h2 className="text-lg font-bold text-foreground mb-4">Material Cost Trends (6 Months)</h2>
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="oklch(0.35 0.15 240)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="oklch(0.35 0.15 240)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.01 240)" />
          <XAxis dataKey="month" stroke="oklch(0.5 0.01 240)" />
          <YAxis stroke="oklch(0.5 0.01 240)" />
          <Tooltip
            contentStyle={{
              backgroundColor: "oklch(1 0 0)",
              border: "1px solid oklch(0.92 0.01 240)",
              borderRadius: "8px",
            }}
          />
          <Area
            type="monotone"
            dataKey="cost"
            stroke="oklch(0.35 0.15 240)"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorCost)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  )
}
