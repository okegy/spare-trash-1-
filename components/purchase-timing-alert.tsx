"use client"

import { Card } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"

export default function PurchaseTimingAlert() {
  return (
    <Card className="glow-accent p-6 bg-gradient-to-br from-accent/5 to-accent/10">
      <div className="flex items-start gap-4">
        <div className="p-3 bg-accent/20 rounded-lg">
          <CheckCircle className="text-accent" size={24} />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-foreground mb-1">Best Time to Buy</h3>
          <p className="text-sm text-muted-foreground mb-3">Tomorrow - Steel prices expected to drop 2.3%</p>
          <button className="text-sm font-semibold text-accent hover:text-accent/80 transition-all">
            View Details →
          </button>
        </div>
      </div>
    </Card>
  )
}
