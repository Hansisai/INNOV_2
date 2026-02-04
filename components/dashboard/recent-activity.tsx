"use client"

import { MessageSquareWarning, Wrench, AlertTriangle, CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"

const activities = [
  {
    id: 1,
    type: "complaint",
    title: "New complaint submitted",
    description: "Network issue in Block A - Room 205",
    time: "5 min ago",
    status: "pending",
    icon: MessageSquareWarning,
  },
  {
    id: 2,
    type: "maintenance",
    title: "Maintenance completed",
    description: "AC repair in Computer Lab 3",
    time: "1 hour ago",
    status: "resolved",
    icon: Wrench,
  },
  {
    id: 3,
    type: "alert",
    title: "Emergency alert posted",
    description: "Power outage scheduled for Block B",
    time: "2 hours ago",
    status: "active",
    icon: AlertTriangle,
  },
  {
    id: 4,
    type: "complaint",
    title: "Complaint resolved",
    description: "Water leakage in Hostel Wing C",
    time: "3 hours ago",
    status: "resolved",
    icon: CheckCircle2,
  },
  {
    id: 5,
    type: "maintenance",
    title: "Maintenance request assigned",
    description: "Projector replacement in Seminar Hall",
    time: "4 hours ago",
    status: "in-progress",
    icon: Wrench,
  },
]

export function RecentActivity() {
  return (
    <div className="rounded-xl bg-card border border-border p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-card-foreground">Recent Activity</h3>
        <button className="text-xs text-primary hover:underline">View all</button>
      </div>
      <div className="space-y-4">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className="flex items-start gap-3 pb-4 border-b border-border last:border-0 last:pb-0"
          >
            <div
              className={cn(
                "flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg",
                activity.status === "resolved" && "bg-success/10 text-success",
                activity.status === "pending" && "bg-warning/10 text-warning",
                activity.status === "active" && "bg-destructive/10 text-destructive",
                activity.status === "in-progress" && "bg-primary/10 text-primary"
              )}
            >
              <activity.icon className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-card-foreground truncate">
                {activity.title}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {activity.description}
              </p>
            </div>
            <span className="text-xs text-muted-foreground flex-shrink-0">
              {activity.time}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
