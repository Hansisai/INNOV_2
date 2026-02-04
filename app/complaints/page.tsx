"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Header } from "@/components/dashboard/header"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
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
import { Plus, Eye, UserPlus } from "lucide-react"
import { cn } from "@/lib/utils"

const complaints = [
  {
    id: "CMP001",
    studentName: "John Smith",
    issueType: "Electricity",
    description: "Power outage in Room 205",
    priority: "High",
    status: "Pending",
    date: "2024-01-15",
  },
  {
    id: "CMP002",
    studentName: "Sarah Johnson",
    issueType: "Network",
    description: "WiFi not working in Library",
    priority: "Medium",
    status: "In Progress",
    date: "2024-01-15",
  },
  {
    id: "CMP003",
    studentName: "Mike Brown",
    issueType: "Water",
    description: "Water leakage in Hostel Block C",
    priority: "High",
    status: "Pending",
    date: "2024-01-14",
  },
  {
    id: "CMP004",
    studentName: "Emily Davis",
    issueType: "AC/Ventilation",
    description: "AC not cooling in Computer Lab 2",
    priority: "Low",
    status: "Resolved",
    date: "2024-01-14",
  },
  {
    id: "CMP005",
    studentName: "James Wilson",
    issueType: "Furniture",
    description: "Broken chairs in Lecture Hall 3",
    priority: "Medium",
    status: "In Progress",
    date: "2024-01-13",
  },
  {
    id: "CMP006",
    studentName: "Lisa Anderson",
    issueType: "Electricity",
    description: "Flickering lights in Cafeteria",
    priority: "Low",
    status: "Pending",
    date: "2024-01-13",
  },
  {
    id: "CMP007",
    studentName: "David Martinez",
    issueType: "Network",
    description: "Ethernet port not working in Dorm 401",
    priority: "Medium",
    status: "Resolved",
    date: "2024-01-12",
  },
]

const priorityColors = {
  High: "bg-destructive/10 text-destructive border-destructive/20",
  Medium: "bg-warning/10 text-warning border-warning/20",
  Low: "bg-muted text-muted-foreground border-border",
}

const statusColors = {
  Pending: "bg-warning/10 text-warning border-warning/20",
  "In Progress": "bg-primary/10 text-primary border-primary/20",
  Resolved: "bg-success/10 text-success border-success/20",
}

export default function ComplaintsPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  return (
    <DashboardLayout>
      <Header
        title="Complaint Management"
        description="Track and manage student complaints"
      />
      <div className="p-4 lg:p-6 space-y-6">
        {/* Actions Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Select defaultValue="all">
              <SelectTrigger className="w-40 bg-secondary border-border text-foreground">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all">
              <SelectTrigger className="w-40 bg-secondary border-border text-foreground">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="electricity">Electricity</SelectItem>
                <SelectItem value="water">Water</SelectItem>
                <SelectItem value="network">Network</SelectItem>
                <SelectItem value="ac">AC/Ventilation</SelectItem>
                <SelectItem value="furniture">Furniture</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Plus className="h-4 w-4 mr-2" />
                Raise Complaint
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border">
              <DialogHeader>
                <DialogTitle className="text-foreground">Submit New Complaint</DialogTitle>
                <DialogDescription className="text-muted-foreground">
                  Fill in the details below to submit a new complaint.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-foreground">Student Name</Label>
                  <Input
                    id="name"
                    placeholder="Enter your name"
                    className="bg-secondary border-border text-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type" className="text-foreground">Issue Type</Label>
                  <Select>
                    <SelectTrigger className="bg-secondary border-border text-foreground">
                      <SelectValue placeholder="Select issue type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="electricity">Electricity</SelectItem>
                      <SelectItem value="water">Water</SelectItem>
                      <SelectItem value="network">Network</SelectItem>
                      <SelectItem value="ac">AC/Ventilation</SelectItem>
                      <SelectItem value="furniture">Furniture</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="priority" className="text-foreground">Priority</Label>
                  <Select>
                    <SelectTrigger className="bg-secondary border-border text-foreground">
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description" className="text-foreground">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe the issue in detail"
                    className="bg-secondary border-border text-foreground min-h-[100px]"
                  />
                </div>
                <Button
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Submit Complaint
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Complaints Table */}
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-muted-foreground">ID</TableHead>
                <TableHead className="text-muted-foreground">Student Name</TableHead>
                <TableHead className="text-muted-foreground">Issue Type</TableHead>
                <TableHead className="text-muted-foreground">Priority</TableHead>
                <TableHead className="text-muted-foreground">Status</TableHead>
                <TableHead className="text-muted-foreground">Date</TableHead>
                <TableHead className="text-muted-foreground text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {complaints.map((complaint) => (
                <TableRow key={complaint.id} className="border-border">
                  <TableCell className="font-medium text-foreground">
                    {complaint.id}
                  </TableCell>
                  <TableCell className="text-foreground">{complaint.studentName}</TableCell>
                  <TableCell className="text-muted-foreground">{complaint.issueType}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={cn(
                        "font-medium",
                        priorityColors[complaint.priority as keyof typeof priorityColors]
                      )}
                    >
                      {complaint.priority}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={cn(
                        "font-medium",
                        statusColors[complaint.status as keyof typeof statusColors]
                      )}
                    >
                      {complaint.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{complaint.date}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-foreground"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-foreground"
                      >
                        <UserPlus className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </DashboardLayout>
  )
}
