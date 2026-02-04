import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Header } from "@/components/dashboard/header"
import { StatCard } from "@/components/dashboard/stat-card"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { AnalyticsChart } from "@/components/dashboard/analytics-chart"
import { MessageSquareWarning, Wrench, Building2, AlertTriangle } from "lucide-react"

export default function DashboardPage() {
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
            value={156}
            change="+12% from last week"
            changeType="negative"
            icon={MessageSquareWarning}
          />
          <StatCard
            title="Active Maintenance"
            value={23}
            change="8 assigned today"
            changeType="neutral"
            icon={Wrench}
            iconColor="text-warning"
          />
          <StatCard
            title="Available Classrooms"
            value={42}
            change="85% capacity"
            changeType="positive"
            icon={Building2}
            iconColor="text-success"
          />
          <StatCard
            title="Emergency Alerts"
            value={3}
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
