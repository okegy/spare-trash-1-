"use client"

import { Card } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

export default function ForecastChart() {
  const data = [
    { day: "Mon", predicted: 2400, actual: 2210 },
    { day: "Tue", predicted: 2210, actual: 2290 },
    { day: "Wed", predicted: 2290, actual: 2000 },
    { day: "Thu", predicted: 2000, actual: 2181 },
    { day: "Fri", predicted: 2181, actual: 2500 },
    { day: "Sat", predicted: 2500, actual: 2100 },
    { day: "Sun", predicted: 2100, actual: 2300 },
  ]

  return (
    <Card className="glow-border p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-foreground">7-Day Price Forecast</h2>
        <div className="flex items-center gap-4 mt-3">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary" />
            <span className="text-sm text-muted-foreground">Predicted</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-accent" />
            <span className="text-sm text-muted-foreground">Actual</span>
          </div>
          <div className="ml-auto">
            <p className="text-sm font-semibold text-accent">AI Insight: Predicted Price Increase +5%</p>
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.01 240)" />
          <XAxis dataKey="day" stroke="oklch(0.5 0.01 240)" />
          <YAxis stroke="oklch(0.5 0.01 240)" />
          <Tooltip
            contentStyle={{
              backgroundColor: "oklch(1 0 0)",
              border: "1px solid oklch(0.92 0.01 240)",
              borderRadius: "8px",
            }}
          />
          <Line
            type="monotone"
            dataKey="predicted"
            stroke="oklch(0.35 0.15 240)"
            strokeWidth={2}
            dot={{ fill: "oklch(0.35 0.15 240)" }}
          />
          <Line
            type="monotone"
            dataKey="actual"
            stroke="oklch(0.55 0.2 30)"
            strokeWidth={2}
            dot={{ fill: "oklch(0.55 0.2 30)" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  )
}
