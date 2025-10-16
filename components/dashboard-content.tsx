"use client"

import { TrendingUp, TrendingDown, Zap } from "lucide-react"
import { Card } from "@/components/ui/card"
import PriceTrackerCard from "@/components/price-tracker-card"
import ForecastChart from "@/components/forecast-chart"
import VendorComparison from "@/components/vendor-comparison"
import PurchaseTimingAlert from "@/components/purchase-timing-alert"
import HistoricalTrend from "@/components/historical-trend"

export default function DashboardContent() {
  return (
    <div className="p-6 space-y-6 bg-gradient-to-br from-background via-background to-secondary/10">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Real-time procurement intelligence</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="glow-border p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Avg Material Cost</p>
              <p className="text-2xl font-bold text-foreground mt-2">$2,450</p>
            </div>
            <TrendingDown className="text-accent" size={24} />
          </div>
          <p className="text-xs text-accent mt-3">↓ 3.2% from last week</p>
        </Card>

        <Card className="glow-border p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Active Vendors</p>
              <p className="text-2xl font-bold text-foreground mt-2">24</p>
            </div>
            <Users className="text-primary" size={24} />
          </div>
          <p className="text-xs text-primary mt-3">↑ 2 new vendors</p>
        </Card>

        <Card className="glow-border p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Pending Orders</p>
              <p className="text-2xl font-bold text-foreground mt-2">12</p>
            </div>
            <Zap className="text-primary" size={24} />
          </div>
          <p className="text-xs text-muted-foreground mt-3">Avg delivery: 3.2 days</p>
        </Card>

        <Card className="glow-border p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Cost Savings</p>
              <p className="text-2xl font-bold text-foreground mt-2">$18.5K</p>
            </div>
            <TrendingUp className="text-accent" size={24} />
          </div>
          <p className="text-xs text-accent mt-3">This month</p>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          <PriceTrackerCard />
          <HistoricalTrend />
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <PurchaseTimingAlert />
          <VendorComparison />
        </div>
      </div>

      {/* Forecast Section */}
      <ForecastChart />
    </div>
  )
}

function Users({ className, size }: any) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}
