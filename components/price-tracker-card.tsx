"use client"

import { Card } from "@/components/ui/card"
import { TrendingUp, TrendingDown } from "lucide-react"

export default function PriceTrackerCard() {
  const materials = [
    { name: "Steel", price: "$850/ton", change: -2.5, trend: "down" },
    { name: "Copper", price: "$9,200/ton", change: 3.8, trend: "up" },
    { name: "Aluminum", price: "$2,450/ton", change: -1.2, trend: "down" },
    { name: "Lithium", price: "$18,500/kg", change: 5.2, trend: "up" },
  ]

  return (
    <Card className="glow-border p-6">
      <h2 className="text-xl font-bold text-foreground mb-4">Real-Time Material Prices</h2>
      <div className="space-y-3">
        {materials.map((material) => (
          <div
            key={material.name}
            className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg hover:bg-secondary transition-all"
          >
            <div>
              <p className="font-semibold text-foreground">{material.name}</p>
              <p className="text-sm text-muted-foreground">{material.price}</p>
            </div>
            <div className={`flex items-center gap-2 ${material.trend === "up" ? "text-accent" : "text-primary"}`}>
              {material.trend === "up" ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
              <span className="font-semibold">
                {material.change > 0 ? "+" : ""}
                {material.change}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
