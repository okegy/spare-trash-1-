"use client"

import { Heart, Zap, TrendingUp } from "lucide-react"

export default function DashboardFooter() {
  return (
    <footer className="bg-card border-t border-border py-6 px-8 mt-auto">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
          <div className="space-y-2 animate-slide-up">
            <div className="flex items-center gap-2 mb-3">
              <Zap size={18} className="text-accent animate-pulse-glow" />
              <h3 className="font-semibold text-foreground">Real-Time Updates</h3>
            </div>
            <p className="text-sm text-muted-foreground">Data refreshes every 5 minutes with live market feeds</p>
          </div>

          <div className="space-y-2 animate-slide-up" style={{ animationDelay: "100ms" }}>
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp size={18} className="text-primary animate-bounce-subtle" />
              <h3 className="font-semibold text-foreground">AI-Powered Insights</h3>
            </div>
            <p className="text-sm text-muted-foreground">Machine learning algorithms predict market trends</p>
          </div>

          <div className="space-y-2 animate-slide-up" style={{ animationDelay: "200ms" }}>
            <div className="flex items-center gap-2 mb-3">
              <Heart size={18} className="text-red-500 animate-pulse" />
              <h3 className="font-semibold text-foreground">Built with Care</h3>
            </div>
            <p className="text-sm text-muted-foreground">Designed for procurement professionals worldwide</p>
          </div>
        </div>

        <div className="border-t border-border pt-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse-glow" />
              <p className="text-sm text-muted-foreground">PS3 Smart Procurement © 2025 • All rights reserved</p>
            </div>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors hover:underline">
                Privacy
              </a>
              <a href="#" className="hover:text-foreground transition-colors hover:underline">
                Terms
              </a>
              <a href="#" className="hover:text-foreground transition-colors hover:underline">
                Support
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
