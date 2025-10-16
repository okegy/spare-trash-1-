"use client"

import { User, Search, Zap } from "lucide-react"
import { Input } from "@/components/ui/input"
import { useState } from "react"

export default function TopNav() {
  const [notificationPulse, setNotificationPulse] = useState(false)

  return (
    <div className="h-16 bg-white border-b border-border flex items-center justify-between px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent animate-shimmer" />

      <div className="flex-1 max-w-md relative z-10">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={18} />
          <Input type="text" placeholder="Search materials, vendors..." className="pl-10 bg-secondary" />
        </div>
      </div>

      <div className="flex items-center gap-4 relative z-10">
        <button
          className="relative p-2 hover:bg-secondary rounded-lg transition-all"
          onMouseEnter={() => setNotificationPulse(true)}
          onMouseLeave={() => setNotificationPulse(false)}
        >
          <Zap size={20} className={`text-accent transition-all ${notificationPulse ? "animate-rotate-slow" : ""}`} />
          <span
            className={`absolute top-1 right-1 w-2 h-2 bg-accent rounded-full ${notificationPulse ? "animate-pulse-glow" : "animate-pulse"}`}
          />
        </button>
        <button className="p-2 hover:bg-secondary rounded-lg transition-all hover:scale-110 duration-300">
          <User size={20} className="text-foreground" />
        </button>
      </div>
    </div>
  )
}
