"use client"

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { TrendingUp, TrendingDown } from "lucide-react"

const trendData = [
  { month: "Jan", steel: 450, aluminum: 320, copper: 280 },
  { month: "Feb", steel: 480, aluminum: 340, copper: 290 },
  { month: "Mar", steel: 520, aluminum: 380, copper: 310 },
  { month: "Apr", steel: 490, aluminum: 360, copper: 300 },
  { month: "May", steel: 550, aluminum: 400, copper: 330 },
  { month: "Jun", steel: 580, aluminum: 420, copper: 350 },
]

const materialTrends = [
  { name: "Steel", trend: 8.5, price: "$520/ton", status: "up" },
  { name: "Aluminum", trend: 6.2, price: "$420/kg", status: "up" },
  { name: "Copper", trend: 4.1, price: "$350/kg", status: "up" },
  { name: "Plastic", trend: -2.3, price: "$2.10/kg", status: "down" },
]

export default function PriceTrends() {
  return (
    <div className="p-8 space-y-8 animate-fade-in">
      {/* Header with animation */}
      <div className="space-y-2 animate-slide-down">
        <h1 className="text-3xl font-bold text-foreground">Price Trends Analysis</h1>
        <p className="text-muted-foreground">Track material price movements over time</p>
      </div>

      {/* Material Trends Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {materialTrends.map((material, idx) => (
          <div
            key={material.name}
            className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-all duration-300 animate-scale-in"
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-foreground">{material.name}</h3>
              {material.status === "up" ? (
                <TrendingUp className="text-green-500" size={20} />
              ) : (
                <TrendingDown className="text-red-500" size={20} />
              )}
            </div>
            <p className="text-2xl font-bold text-foreground mb-2">{material.price}</p>
            <p className={`text-sm font-medium ${material.status === "up" ? "text-green-500" : "text-red-500"}`}>
              {material.status === "up" ? "+" : ""}
              {material.trend}% this month
            </p>
          </div>
        ))}
      </div>

      {/* Trend Chart */}
      <div className="bg-card border border-border rounded-lg p-6 animate-slide-up">
        <h2 className="text-xl font-bold text-foreground mb-6">6-Month Price Trends</h2>
        <ResponsiveContainer width="100%" height={400}>
          <AreaChart data={trendData}>
            <defs>
              <linearGradient id="colorSteel" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorAluminum" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorCopper" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip contentStyle={{ backgroundColor: "#1f2937", border: "1px solid #374151" }} />
            <Legend />
            <Area type="monotone" dataKey="steel" stroke="#3b82f6" fillOpacity={1} fill="url(#colorSteel)" />
            <Area type="monotone" dataKey="aluminum" stroke="#f97316" fillOpacity={1} fill="url(#colorAluminum)" />
            <Area type="monotone" dataKey="copper" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorCopper)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
