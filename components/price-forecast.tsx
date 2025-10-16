"use client"

import { Card } from "@/components/ui/card"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

export default function PriceForecast() {
  const forecastData = [
    { week: "Week 1", steel: 850, copper: 9200, aluminum: 2450 },
    { week: "Week 2", steel: 835, copper: 9350, aluminum: 2420 },
    { week: "Week 3", steel: 820, copper: 9500, aluminum: 2390 },
    { week: "Week 4", steel: 810, copper: 9650, aluminum: 2360 },
  ]

  const monthlyData = [
    { month: "Jan", predicted: 2400, confidence: 95 },
    { month: "Feb", predicted: 2210, confidence: 92 },
    { month: "Mar", predicted: 2290, confidence: 88 },
    { month: "Apr", predicted: 2000, confidence: 85 },
    { month: "May", predicted: 2181, confidence: 90 },
    { month: "Jun", predicted: 2500, confidence: 87 },
  ]

  return (
    <div className="p-6 space-y-6 bg-gradient-to-br from-background via-background to-secondary/10">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Price Forecasts</h1>
        <p className="text-muted-foreground mt-1">AI-powered price predictions and trends</p>
      </div>

      {/* 4-Week Forecast */}
      <Card className="glow-border p-6">
        <h2 className="text-xl font-bold text-foreground mb-4">4-Week Material Forecast</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={forecastData}>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.01 240)" />
            <XAxis dataKey="week" stroke="oklch(0.5 0.01 240)" />
            <YAxis stroke="oklch(0.5 0.01 240)" />
            <Tooltip
              contentStyle={{
                backgroundColor: "oklch(1 0 0)",
                border: "1px solid oklch(0.92 0.01 240)",
                borderRadius: "8px",
              }}
            />
            <Legend />
            <Line type="monotone" dataKey="steel" stroke="oklch(0.35 0.15 240)" strokeWidth={2} />
            <Line type="monotone" dataKey="copper" stroke="oklch(0.55 0.2 30)" strokeWidth={2} />
            <Line type="monotone" dataKey="aluminum" stroke="oklch(0.65 0.15 200)" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Monthly Confidence */}
      <Card className="glow-border p-6">
        <h2 className="text-xl font-bold text-foreground mb-4">30-Day Forecast with Confidence</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={monthlyData}>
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
            <Bar dataKey="predicted" fill="oklch(0.35 0.15 240)" />
            <Bar dataKey="confidence" fill="oklch(0.55 0.2 30)" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* AI Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="glow-accent p-4 bg-gradient-to-br from-accent/5 to-accent/10">
          <p className="text-sm text-muted-foreground mb-2">Steel Trend</p>
          <p className="text-2xl font-bold text-foreground">↓ 4.7%</p>
          <p className="text-xs text-accent mt-2">Expected decline over 30 days</p>
        </Card>

        <Card className="glow-border p-4">
          <p className="text-sm text-muted-foreground mb-2">Copper Trend</p>
          <p className="text-2xl font-bold text-foreground">↑ 2.3%</p>
          <p className="text-xs text-primary mt-2">Slight increase expected</p>
        </Card>

        <Card className="glow-border p-4">
          <p className="text-sm text-muted-foreground mb-2">Aluminum Trend</p>
          <p className="text-2xl font-bold text-foreground">→ 0.8%</p>
          <p className="text-xs text-muted-foreground mt-2">Stable market conditions</p>
        </Card>
      </div>
    </div>
  )
}
