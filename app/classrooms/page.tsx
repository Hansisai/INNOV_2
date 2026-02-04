"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Header } from "@/components/dashboard/header"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Building2, Users, Clock, Wrench } from "lucide-react"
import { cn } from "@/lib/utils"

const rooms = [
  {
    id: "CR101",
    name: "Lecture Hall 1",
    block: "Block A",
    department: "Computer Science",
    capacity: 120,
    status: "Available",
    currentClass: null,
  },
  {
    id: "CR102",
    name: "Computer Lab 1",
    block: "Block A",
    department: "Computer Science",
    capacity: 60,
    status: "Occupied",
    currentClass: "Data Structures - Prof. Smith",
  },
  {
    id: "CR103",
    name: "Seminar Hall",
    block: "Block A",
    department: "General",
    capacity: 200,
    status: "Available",
    currentClass: null,
  },
  {
    id: "CR201",
    name: "Physics Lab",
    block: "Block B",
    department: "Physics",
    capacity: 40,
    status: "Under Maintenance",
    currentClass: null,
  },
  {
    id: "CR202",
    name: "Lecture Hall 2",
    block: "Block B",
    department: "Physics",
    capacity: 80,
    status: "Occupied",
    currentClass: "Quantum Mechanics - Prof. Johnson",
  },
  {
    id: "CR203",
    name: "Tutorial Room 1",
    block: "Block B",
    department: "General",
    capacity: 30,
    status: "Available",
    currentClass: null,
  },
  {
    id: "CR301",
    name: "Chemistry Lab",
    block: "Block C",
    department: "Chemistry",
    capacity: 50,
    status: "Occupied",
    currentClass: "Organic Chemistry - Prof. Davis",
  },
  {
    id: "CR302",
    name: "Lecture Hall 3",
    block: "Block C",
    department: "Chemistry",
    capacity: 100,
    status: "Available",
    currentClass: null,
  },
  {
    id: "CR303",
    name: "Conference Room",
    block: "Block C",
    department: "General",
    capacity: 25,
    status: "Under Maintenance",
    currentClass: null,
  },
  {
    id: "CR401",
    name: "Computer Lab 2",
    block: "Block D",
    department: "Computer Science",
    capacity: 45,
    status: "Available",
    currentClass: null,
  },
  {
    id: "CR402",
    name: "Electronics Lab",
    block: "Block D",
    department: "Electronics",
    capacity: 35,
    status: "Occupied",
    currentClass: "Digital Circuits - Prof. Martinez",
  },
  {
    id: "CR403",
    name: "Workshop",
    block: "Block D",
    department: "Mechanical",
    capacity: 40,
    status: "Available",
    currentClass: null,
  },
]

const statusConfig = {
  Available: {
    color: "bg-success/10 text-success border-success/20",
    icon: Building2,
  },
  Occupied: {
    color: "bg-primary/10 text-primary border-primary/20",
    icon: Users,
  },
  "Under Maintenance": {
    color: "bg-warning/10 text-warning border-warning/20",
    icon: Wrench,
  },
}

export default function ClassroomsPage() {
  const [blockFilter, setBlockFilter] = useState("all")
  const [departmentFilter, setDepartmentFilter] = useState("all")

  const filteredRooms = rooms.filter((room) => {
    if (blockFilter !== "all" && room.block !== blockFilter) return false
    if (departmentFilter !== "all" && room.department !== departmentFilter) return false
    return true
  })

  const stats = {
    available: filteredRooms.filter((r) => r.status === "Available").length,
    occupied: filteredRooms.filter((r) => r.status === "Occupied").length,
    maintenance: filteredRooms.filter((r) => r.status === "Under Maintenance").length,
  }

  return (
    <DashboardLayout>
      <Header
        title="Classroom Utilization"
        description="Monitor room availability across campus"
      />
      <div className="p-4 lg:p-6 space-y-6">
        {/* Stats Bar */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-success/10 border border-success/20">
            <div className="w-2 h-2 rounded-full bg-success" />
            <span className="text-sm font-medium text-success">
              {stats.available} Available
            </span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 border border-primary/20">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <span className="text-sm font-medium text-primary">
              {stats.occupied} Occupied
            </span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-warning/10 border border-warning/20">
            <div className="w-2 h-2 rounded-full bg-warning" />
            <span className="text-sm font-medium text-warning">
              {stats.maintenance} Under Maintenance
            </span>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <Select value={blockFilter} onValueChange={setBlockFilter}>
            <SelectTrigger className="w-40 bg-secondary border-border text-foreground">
              <SelectValue placeholder="Filter by block" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Blocks</SelectItem>
              <SelectItem value="Block A">Block A</SelectItem>
              <SelectItem value="Block B">Block B</SelectItem>
              <SelectItem value="Block C">Block C</SelectItem>
              <SelectItem value="Block D">Block D</SelectItem>
            </SelectContent>
          </Select>
          <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
            <SelectTrigger className="w-48 bg-secondary border-border text-foreground">
              <SelectValue placeholder="Filter by department" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              <SelectItem value="Computer Science">Computer Science</SelectItem>
              <SelectItem value="Physics">Physics</SelectItem>
              <SelectItem value="Chemistry">Chemistry</SelectItem>
              <SelectItem value="Electronics">Electronics</SelectItem>
              <SelectItem value="Mechanical">Mechanical</SelectItem>
              <SelectItem value="General">General</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Room Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredRooms.map((room) => {
            const config = statusConfig[room.status as keyof typeof statusConfig]
            const StatusIcon = config.icon
            return (
              <div
                key={room.id}
                className="rounded-xl bg-card border border-border p-5 transition-all hover:border-primary/30"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {room.id}
                    </p>
                    <h3 className="font-semibold text-card-foreground mt-1">
                      {room.name}
                    </h3>
                  </div>
                  <Badge variant="outline" className={cn("font-medium", config.color)}>
                    {room.status}
                  </Badge>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Building2 className="h-4 w-4" />
                    <span>{room.block}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>Capacity: {room.capacity}</span>
                  </div>
                  {room.currentClass && (
                    <div className="flex items-center gap-2 text-primary">
                      <Clock className="h-4 w-4" />
                      <span className="truncate">{room.currentClass}</span>
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-border">
                  <p className="text-xs text-muted-foreground">
                    Department: {room.department}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </DashboardLayout>
  )
}
