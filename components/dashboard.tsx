"use client"

import { useState } from "react"
import Sidebar from "@/components/sidebar"
import TopNav from "@/components/top-nav"
import DashboardContent from "@/components/dashboard-content"
import VendorAnalytics from "@/components/vendor-analytics"
import PriceForecast from "@/components/price-forecast"
import Reports from "@/components/reports"
import PriceTrends from "@/components/price-trends"
import Alerts from "@/components/alerts"
import Settings from "@/components/settings"
import DashboardFooter from "@/components/dashboard-footer"

export default function Dashboard() {
  const [currentPage, setCurrentPage] = useState("dashboard")

  const renderPage = () => {
    switch (currentPage) {
      case "trends":
        return <PriceTrends />
      case "vendors":
        return <VendorAnalytics />
      case "forecast":
        return <PriceForecast />
      case "alerts":
        return <Alerts />
      case "reports":
        return <Reports />
      case "settings":
        return <Settings />
      default:
        return <DashboardContent />
    }
  }

  return (
    <div className="flex h-screen bg-background flex-col">
      <div className="flex flex-1 overflow-hidden">
        <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <TopNav />
          <main className="flex-1 overflow-auto flex flex-col">{renderPage()}</main>
          <DashboardFooter />
        </div>
      </div>
    </div>
  )
}
