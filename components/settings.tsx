"use client"

import { Save, Bell, Lock, Eye } from "lucide-react"
import { useState } from "react"

export default function Settings() {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    priceAlerts: true,
    vendorUpdates: true,
    darkMode: false,
    twoFactor: false,
  })

  const [saved, setSaved] = useState(false)

  const handleToggle = (key: keyof typeof settings) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="p-8 space-y-8 animate-fade-in">
      {/* Header with animation */}
      <div className="space-y-2 animate-slide-down">
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground">Manage your preferences and account settings</p>
      </div>

      {/* Settings Sections */}
      <div className="space-y-6 max-w-2xl">
        {/* Notifications Section */}
        <div className="bg-card border border-border rounded-lg p-6 animate-slide-up">
          <div className="flex items-center gap-3 mb-6">
            <Bell size={24} className="text-primary" />
            <h2 className="text-xl font-bold text-foreground">Notifications</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Email Notifications</p>
                <p className="text-sm text-muted-foreground">Receive updates via email</p>
              </div>
              <button
                onClick={() => handleToggle("emailNotifications")}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  settings.emailNotifications ? "bg-primary" : "bg-gray-300"
                }`}
              >
                <div
                  className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                    settings.emailNotifications ? "translate-x-6" : ""
                  }`}
                />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Price Alerts</p>
                <p className="text-sm text-muted-foreground">Get notified of price changes</p>
              </div>
              <button
                onClick={() => handleToggle("priceAlerts")}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  settings.priceAlerts ? "bg-primary" : "bg-gray-300"
                }`}
              >
                <div
                  className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                    settings.priceAlerts ? "translate-x-6" : ""
                  }`}
                />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Vendor Updates</p>
                <p className="text-sm text-muted-foreground">Receive vendor notifications</p>
              </div>
              <button
                onClick={() => handleToggle("vendorUpdates")}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  settings.vendorUpdates ? "bg-primary" : "bg-gray-300"
                }`}
              >
                <div
                  className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                    settings.vendorUpdates ? "translate-x-6" : ""
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Security Section */}
        <div
          className="bg-card border border-border rounded-lg p-6 animate-slide-up"
          style={{ animationDelay: "100ms" }}
        >
          <div className="flex items-center gap-3 mb-6">
            <Lock size={24} className="text-primary" />
            <h2 className="text-xl font-bold text-foreground">Security</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Two-Factor Authentication</p>
                <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
              </div>
              <button
                onClick={() => handleToggle("twoFactor")}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  settings.twoFactor ? "bg-primary" : "bg-gray-300"
                }`}
              >
                <div
                  className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                    settings.twoFactor ? "translate-x-6" : ""
                  }`}
                />
              </button>
            </div>
            <button className="w-full px-4 py-3 rounded-lg border border-border text-foreground hover:bg-accent transition-colors font-medium">
              Change Password
            </button>
          </div>
        </div>

        {/* Display Section */}
        <div
          className="bg-card border border-border rounded-lg p-6 animate-slide-up"
          style={{ animationDelay: "200ms" }}
        >
          <div className="flex items-center gap-3 mb-6">
            <Eye size={24} className="text-primary" />
            <h2 className="text-xl font-bold text-foreground">Display</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Dark Mode</p>
                <p className="text-sm text-muted-foreground">Coming soon</p>
              </div>
              <button
                disabled
                className={`relative w-12 h-6 rounded-full transition-colors opacity-50 cursor-not-allowed ${
                  settings.darkMode ? "bg-primary" : "bg-gray-300"
                }`}
              >
                <div
                  className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                    settings.darkMode ? "translate-x-6" : ""
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex gap-4 max-w-2xl animate-slide-up" style={{ animationDelay: "300ms" }}>
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all font-medium"
        >
          <Save size={20} />
          Save Changes
        </button>
        {saved && (
          <div className="flex items-center gap-2 px-6 py-3 bg-green-500/10 text-green-700 rounded-lg border border-green-500/30 animate-pulse">
            ✓ Settings saved successfully
          </div>
        )}
      </div>
    </div>
  )
}
