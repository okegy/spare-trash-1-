"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, FileText, BarChart3, TrendingUp } from "lucide-react"

export default function Reports() {
  const reports = [
    {
      id: 1,
      title: "Monthly Procurement Summary",
      description: "Comprehensive overview of all procurement activities",
      date: "Oct 15, 2024",
      icon: FileText,
    },
    {
      id: 2,
      title: "Vendor Performance Report",
      description: "Detailed analysis of vendor metrics and ratings",
      date: "Oct 14, 2024",
      icon: BarChart3,
    },
    {
      id: 3,
      title: "Price Trend Analysis",
      description: "Historical and predictive price trend analysis",
      date: "Oct 13, 2024",
      icon: TrendingUp,
    },
    {
      id: 4,
      title: "Cost Savings Report",
      description: "Summary of cost optimizations and savings",
      date: "Oct 12, 2024",
      icon: TrendingUp,
    },
  ]

  return (
    <div className="p-6 space-y-6 bg-gradient-to-br from-background via-background to-secondary/10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Reports</h1>
          <p className="text-muted-foreground mt-1">Download and view procurement reports</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 text-white gap-2">
          <Download size={18} />
          Generate Report
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reports.map((report) => {
          const Icon = report.icon
          return (
            <Card key={report.id} className="glow-border p-6 hover:shadow-lg transition-all cursor-pointer">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Icon className="text-primary" size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-foreground mb-1">{report.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{report.description}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">{report.date}</p>
                    <button className="text-primary hover:text-primary/80 transition-all">
                      <Download size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Custom Report Builder */}
      <Card className="glow-border p-6">
        <h2 className="text-xl font-bold text-foreground mb-4">Create Custom Report</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Report Type</label>
            <select className="w-full px-4 py-2 border border-border rounded-lg bg-white text-foreground">
              <option>Vendor Performance</option>
              <option>Price Analysis</option>
              <option>Cost Savings</option>
              <option>Procurement Summary</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Date Range</label>
            <select className="w-full px-4 py-2 border border-border rounded-lg bg-white text-foreground">
              <option>Last 30 Days</option>
              <option>Last 90 Days</option>
              <option>Last 6 Months</option>
              <option>Last Year</option>
            </select>
          </div>
          <div className="flex items-end">
            <Button className="w-full bg-primary hover:bg-primary/90 text-white">Generate</Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
