"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Header } from "@/components/dashboard/header"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Plus,
  AlertTriangle,
  AlertCircle,
  Info,
  Bell,
  Clock,
  MapPin,
} from "lucide-react"
import { cn } from "@/lib/utils"

const alerts = [
  {
    id: 1,
    title: "Power Outage in Block B",
    description:
      "Scheduled maintenance will cause power outage in Block B from 2:00 PM to 5:00 PM today. Please save your work and prepare accordingly.",
    urgency: "Critical",
    type: "Power",
    location: "Block B",
    postedBy: "Admin",
    postedAt: "2 hours ago",
    expiresAt: "Today, 5:00 PM",
  },
  {
    id: 2,
    title: "Water Shutdown Notice",
    description:
      "Water supply will be temporarily suspended in Hostel Wing C for pipe repair work from 10:00 AM to 12:00 PM tomorrow.",
    urgency: "Warning",
    type: "Water",
    location: "Hostel Wing C",
    postedBy: "Maintenance Team",
    postedAt: "5 hours ago",
    expiresAt: "Tomorrow, 12:00 PM",
  },
  {
    id: 3,
    title: "Network Maintenance Scheduled",
    description:
      "Campus WiFi network will undergo scheduled maintenance this Saturday from 6:00 AM to 8:00 AM. Expect intermittent connectivity.",
    urgency: "Info",
    type: "Network",
    location: "Entire Campus",
    postedBy: "IT Department",
    postedAt: "1 day ago",
    expiresAt: "Saturday, 8:00 AM",
  },
  {
    id: 4,
    title: "Fire Drill Announcement",
    description:
      "A fire drill will be conducted on Friday at 11:00 AM. All students and staff must evacuate buildings and assemble at designated points.",
    urgency: "Warning",
    type: "Safety",
    location: "Entire Campus",
    postedBy: "Safety Officer",
    postedAt: "2 days ago",
    expiresAt: "Friday, 12:00 PM",
  },
  {
    id: 5,
    title: "Library Extended Hours",
    description:
      "The main library will have extended hours during exam week. Open from 7:00 AM to 12:00 AM from Monday to Friday.",
    urgency: "Info",
    type: "Announcement",
    location: "Main Library",
    postedBy: "Library Admin",
    postedAt: "3 days ago",
    expiresAt: "Next Friday",
  },
  {
    id: 6,
    title: "Parking Lot Closure",
    description:
      "Parking Lot C will be closed for resurfacing work from Monday to Wednesday. Please use alternative parking areas.",
    urgency: "Info",
    type: "Facility",
    location: "Parking Lot C",
    postedBy: "Facilities Manager",
    postedAt: "4 days ago",
    expiresAt: "Next Wednesday",
  },
]

const urgencyConfig = {
  Critical: {
    color: "bg-destructive/10 text-destructive border-destructive/20",
    icon: AlertTriangle,
    bgColor: "bg-destructive/5",
    borderColor: "border-destructive/30",
  },
  Warning: {
    color: "bg-warning/10 text-warning border-warning/20",
    icon: AlertCircle,
    bgColor: "bg-warning/5",
    borderColor: "border-warning/30",
  },
  Info: {
    color: "bg-primary/10 text-primary border-primary/20",
    icon: Info,
    bgColor: "bg-primary/5",
    borderColor: "border-primary/30",
  },
}

export default function AlertsPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [filterUrgency, setFilterUrgency] = useState("all")

  const filteredAlerts =
    filterUrgency === "all"
      ? alerts
      : alerts.filter((alert) => alert.urgency === filterUrgency)

  return (
    <DashboardLayout>
      <Header
        title="Alerts & Announcements"
        description="Manage campus-wide alerts and notifications"
      />
      <div className="p-4 lg:p-6 space-y-6">
        {/* Actions Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Select value={filterUrgency} onValueChange={setFilterUrgency}>
              <SelectTrigger className="w-40 bg-secondary border-border text-foreground">
                <SelectValue placeholder="Filter by urgency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Alerts</SelectItem>
                <SelectItem value="Critical">Critical</SelectItem>
                <SelectItem value="Warning">Warning</SelectItem>
                <SelectItem value="Info">Information</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Plus className="h-4 w-4 mr-2" />
                Post New Alert
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border max-w-lg">
              <DialogHeader>
                <DialogTitle className="text-foreground">
                  Create New Alert
                </DialogTitle>
                <DialogDescription className="text-muted-foreground">
                  Post a new alert or announcement for the campus.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label htmlFor="title" className="text-foreground">
                    Alert Title
                  </Label>
                  <Input
                    id="title"
                    placeholder="Enter alert title"
                    className="bg-secondary border-border text-foreground"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="urgency" className="text-foreground">
                      Urgency Level
                    </Label>
                    <Select>
                      <SelectTrigger className="bg-secondary border-border text-foreground">
                        <SelectValue placeholder="Select urgency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="critical">Critical</SelectItem>
                        <SelectItem value="warning">Warning</SelectItem>
                        <SelectItem value="info">Information</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="type" className="text-foreground">
                      Alert Type
                    </Label>
                    <Select>
                      <SelectTrigger className="bg-secondary border-border text-foreground">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="power">Power</SelectItem>
                        <SelectItem value="water">Water</SelectItem>
                        <SelectItem value="network">Network</SelectItem>
                        <SelectItem value="safety">Safety</SelectItem>
                        <SelectItem value="facility">Facility</SelectItem>
                        <SelectItem value="announcement">Announcement</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location" className="text-foreground">
                    Affected Location
                  </Label>
                  <Input
                    id="location"
                    placeholder="e.g., Block A, Entire Campus"
                    className="bg-secondary border-border text-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description" className="text-foreground">
                    Description
                  </Label>
                  <Textarea
                    id="description"
                    placeholder="Provide detailed information about the alert"
                    className="bg-secondary border-border text-foreground min-h-[100px]"
                  />
                </div>
                <Button
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Post Alert
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Alerts List */}
        <div className="space-y-4">
          {filteredAlerts.map((alert) => {
            const config = urgencyConfig[alert.urgency as keyof typeof urgencyConfig]
            const UrgencyIcon = config.icon
            return (
              <div
                key={alert.id}
                className={cn(
                  "rounded-xl border p-5 transition-all",
                  config.bgColor,
                  config.borderColor
                )}
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div
                      className={cn(
                        "flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg",
                        config.color
                      )}
                    >
                      <UrgencyIcon className="h-5 w-5" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-foreground">
                          {alert.title}
                        </h3>
                        <Badge variant="outline" className={cn("font-medium", config.color)}>
                          {alert.urgency}
                        </Badge>
                        <Badge
                          variant="outline"
                          className="font-medium bg-secondary/50 text-muted-foreground border-border"
                        >
                          {alert.type}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {alert.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          <span>{alert.location}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Bell className="h-3.5 w-3.5" />
                          <span>Posted by {alert.postedBy}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          <span>{alert.postedAt}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 lg:flex-shrink-0">
                    <span className="text-xs text-muted-foreground">
                      Expires: {alert.expiresAt}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </DashboardLayout>
  )
}
