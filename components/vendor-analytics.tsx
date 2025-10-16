"use client"

import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ArrowUpDown, Download } from "lucide-react"

export default function VendorAnalytics() {
  const vendors = [
    { id: 1, name: "SteelCorp Industries", price: "$850/ton", reliability: "98%", leadTime: "2.1 days", rating: 4.8 },
    { id: 2, name: "MetalPro Solutions", price: "$820/ton", reliability: "95%", leadTime: "3.2 days", rating: 4.5 },
    { id: 3, name: "AlumTech Manufacturing", price: "$890/ton", reliability: "99%", leadTime: "1.8 days", rating: 4.9 },
    { id: 4, name: "CopperWorks Ltd", price: "$9,200/ton", reliability: "92%", leadTime: "4.5 days", rating: 4.2 },
    { id: 5, name: "LithiumTech Corp", price: "$18,500/kg", reliability: "97%", leadTime: "2.8 days", rating: 4.7 },
  ]

  return (
    <div className="p-6 space-y-6 bg-gradient-to-br from-background via-background to-secondary/10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Vendor Analytics</h1>
          <p className="text-muted-foreground mt-1">Compare and analyze vendor performance</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 text-white gap-2">
          <Download size={18} />
          Export Data
        </Button>
      </div>

      <Card className="glow-border overflow-hidden">
        <div className="p-6 border-b border-border">
          <Input placeholder="Search vendors..." className="max-w-md" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-secondary/50">
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  <button className="flex items-center gap-2 hover:text-primary">
                    Vendor Name <ArrowUpDown size={16} />
                  </button>
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  <button className="flex items-center gap-2 hover:text-primary">
                    Price <ArrowUpDown size={16} />
                  </button>
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  <button className="flex items-center gap-2 hover:text-primary">
                    Reliability <ArrowUpDown size={16} />
                  </button>
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  <button className="flex items-center gap-2 hover:text-primary">
                    Lead Time <ArrowUpDown size={16} />
                  </button>
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  <button className="flex items-center gap-2 hover:text-primary">
                    Rating <ArrowUpDown size={16} />
                  </button>
                </th>
              </tr>
            </thead>
            <tbody>
              {vendors.map((vendor) => (
                <tr key={vendor.id} className="border-b border-border hover:bg-secondary/30 transition-all">
                  <td className="px-6 py-4 text-sm font-medium text-foreground">{vendor.name}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{vendor.price}</td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-secondary rounded-full overflow-hidden">
                        <div className="h-full bg-primary" style={{ width: vendor.reliability }} />
                      </div>
                      <span className="text-sm font-semibold text-foreground">{vendor.reliability}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{vendor.leadTime}</td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex items-center gap-1">
                      <span className="text-accent font-semibold">★</span>
                      <span className="font-semibold text-foreground">{vendor.rating}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
