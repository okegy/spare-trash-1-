"use client"

import { AlertCircle, Bell, TrendingUp, Package, Zap } from "lucide-react"
import { useState } from "react"

const alertsData = [
  {
    id: 1,
    type: "price-spike",
    title: "Steel Price Spike Alert",
    message: "Steel prices increased by 8.5% in the last 24 hours",
    severity: "high",
    timestamp: "2 hours ago",
    icon: TrendingUp,
  },
  {
    id: 2,
    type: "vendor-delay",
    title: "Vendor Delivery Delay",
    message: "Supplier ABC Corp delayed shipment by 3 days",
    severity: "medium",
    timestamp: "4 hours ago",
    icon: Package,
  },
  {
    id: 3,
    type: "low-stock",
    title: "Low Stock Warning",
    message: "Aluminum inventory below 20% threshold",
    severity: "medium",
    timestamp: "6 hours ago",
    icon: Zap,
  },
  {
    id: 4,
    type: "forecast",
    title: "Price Forecast Update",
    message: "Copper prices expected to rise 5% next week",
    severity: "low",
    timestamp: "1 day ago",
    icon: Bell,
  },
]

export default function Alerts() {
  const [dismissedAlerts, setDismissedAlerts] = useState<number[]>([])

  const dismissAlert = (id: number) => {
    setDismissedAlerts([...dismissedAlerts, id])
  }

  const visibleAlerts = alertsData.filter((alert) => !dismissedAlerts.includes(alert.id))

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-500/10 border-red-500/30 text-red-700"
      case "medium":
        return "bg-yellow-500/10 border-yellow-500/30 text-yellow-700"
      case "low":
        return "bg-blue-500/10 border-blue-500/30 text-blue-700"
      default:
        return "bg-gray-500/10 border-gray-500/30 text-gray-700"
    }
  }

  return (
    <div className="p-8 space-y-8 animate-fade-in">
      {/* Header with animation */}
      <div className="space-y-2 animate-slide-down">
        <h1 className="text-3xl font-bold text-foreground">Alerts & Notifications</h1>
        <p className="text-muted-foreground">Stay updated with real-time procurement alerts</p>
      </div>

      {/* Alert Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-lg p-6 animate-scale-in">
          <p className="text-sm text-muted-foreground mb-2">Total Alerts</p>
          <p className="text-3xl font-bold text-foreground">{alertsData.length}</p>
        </div>
        <div
          className="bg-card border border-border rounded-lg p-6 animate-scale-in"
          style={{ animationDelay: "100ms" }}
        >
          <p className="text-sm text-muted-foreground mb-2">Active Alerts</p>
          <p className="text-3xl font-bold text-foreground">{visibleAlerts.length}</p>
        </div>
        <div
          className="bg-card border border-border rounded-lg p-6 animate-scale-in"
          style={{ animationDelay: "200ms" }}
        >
          <p className="text-sm text-muted-foreground mb-2">High Priority</p>
          <p className="text-3xl font-bold text-red-500">{alertsData.filter((a) => a.severity === "high").length}</p>
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {visibleAlerts.length > 0 ? (
          visibleAlerts.map((alert, idx) => {
            const Icon = alert.icon
            return (
              <div
                key={alert.id}
                className={`border rounded-lg p-6 flex items-start gap-4 transition-all duration-300 animate-slide-up ${getSeverityColor(alert.severity)}`}
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <Icon size={24} className="flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-1">{alert.title}</h3>
                  <p className="text-sm opacity-90">{alert.message}</p>
                  <p className="text-xs opacity-75 mt-2">{alert.timestamp}</p>
                </div>
                <button
                  onClick={() => dismissAlert(alert.id)}
                  className="flex-shrink-0 px-4 py-2 rounded-lg bg-black/10 hover:bg-black/20 transition-colors text-sm font-medium"
                >
                  Dismiss
                </button>
              </div>
            )
          })
        ) : (
          <div className="bg-card border border-border rounded-lg p-12 text-center animate-fade-in">
            <AlertCircle size={48} className="mx-auto mb-4 text-muted-foreground opacity-50" />
            <p className="text-muted-foreground">No active alerts. Everything is running smoothly!</p>
          </div>
        )}
      </div>
    </div>
  )
}
