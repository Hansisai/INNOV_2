"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Header } from "@/components/dashboard/header"
import { StatCard } from "@/components/dashboard/stat-card"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { AnalyticsChart } from "@/components/dashboard/analytics-chart"
import { MessageSquareWarning, Wrench, Building2, AlertTriangle } from "lucide-react"

export default function DashboardPage() {
  const [stats, setStats] = useState({
    complaints: 0,
    activeMaintenance: 0,
    availableClassrooms: 0,
    criticalAlerts: 0
  })

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/stats')
      if (res.ok) {
        const data = await res.json()
        setStats(data)
      }
    } catch (error) {
      console.error("Failed to fetch stats", error)
    }
  }

  return (
    <DashboardLayout>
      <Header
        title="Dashboard Overview"
        description="Monitor campus operations at a glance"
      />
      <div className="p-4 lg:p-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Complaints"
            value={stats.complaints}
            change="+12% from last week"
            changeType="negative"
            icon={MessageSquareWarning}
          />
          <StatCard
            title="Active Maintenance"
            value={stats.activeMaintenance}
            change="8 assigned today"
            changeType="neutral"
            icon={Wrench}
            iconColor="text-warning"
          />
          <StatCard
            title="Available Classrooms"
            value={stats.availableClassrooms}
            change="85% capacity"
            changeType="positive"
            icon={Building2}
            iconColor="text-success"
          />
          <StatCard
            title="Emergency Alerts"
            value={stats.criticalAlerts}
            change="2 critical"
            changeType="negative"
            icon={AlertTriangle}
            iconColor="text-destructive"
          />
        </div>

        {/* Charts and Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <AnalyticsChart />
          </div>
          <div>
            <RecentActivity />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
