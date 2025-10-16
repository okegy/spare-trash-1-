"use client"

import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

export default function VendorComparison() {
  const vendors = [
    { name: "SteelCorp", rating: 4.8, delivery: "2.1 days", price: "$850" },
    { name: "MetalPro", rating: 4.5, delivery: "3.2 days", price: "$820" },
    { name: "AlumTech", rating: 4.9, delivery: "1.8 days", price: "$890" },
  ]

  return (
    <Card className="glow-border p-6">
      <h2 className="text-lg font-bold text-foreground mb-4">Top Vendors</h2>
      <div className="space-y-3">
        {vendors.map((vendor) => (
          <div key={vendor.name} className="p-3 bg-secondary/50 rounded-lg">
            <div className="flex items-start justify-between mb-2">
              <p className="font-semibold text-foreground">{vendor.name}</p>
              <div className="flex items-center gap-1">
                <Star size={16} className="fill-accent text-accent" />
                <span className="text-sm font-semibold text-foreground">{vendor.rating}</span>
              </div>
            </div>
            <div className="text-xs text-muted-foreground space-y-1">
              <p>Delivery: {vendor.delivery}</p>
              <p>Price: {vendor.price}/unit</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
