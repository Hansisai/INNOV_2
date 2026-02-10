import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // Seed default admin user
  const adminPassword = await bcrypt.hash('admin123', 10)
  await prisma.user.upsert({
    where: { email: 'admin@campus.edu' },
    update: {},
    create: {
      email: 'admin@campus.edu',
      password: adminPassword,
      name: 'Admin User',
      role: 'Admin',
    },
  })

  // Seed Complaints
  const complaints = [
    {
      id: "CMP001",
      studentName: "John Smith",
      issueType: "Electricity",
      description: "Power outage in Room 205",
      priority: "High",
      status: "Pending",
      createdAt: new Date("2024-01-15"),
    },
    {
      id: "CMP002",
      studentName: "Sarah Johnson",
      issueType: "Network",
      description: "WiFi not working in Library",
      priority: "Medium",
      status: "In Progress",
      createdAt: new Date("2024-01-15"),
    },
    {
      id: "CMP003",
      studentName: "Mike Brown",
      issueType: "Water",
      description: "Water leakage in Hostel Block C",
      priority: "High",
      status: "Pending",
      createdAt: new Date("2024-01-14"),
    },
    {
      id: "CMP004",
      studentName: "Emily Davis",
      issueType: "AC/Ventilation",
      description: "AC not cooling in Computer Lab 2",
      priority: "Low",
      status: "Resolved",
      createdAt: new Date("2024-01-14"),
    },
    {
      id: "CMP005",
      studentName: "James Wilson",
      issueType: "Furniture",
      description: "Broken chairs in Lecture Hall 3",
      priority: "Medium",
      status: "In Progress",
      createdAt: new Date("2024-01-13"),
    },
    {
      id: "CMP006",
      studentName: "Lisa Anderson",
      issueType: "Electricity",
      description: "Flickering lights in Cafeteria",
      priority: "Low",
      status: "Pending",
      createdAt: new Date("2024-01-13"),
    },
    {
      id: "CMP007",
      studentName: "David Martinez",
      issueType: "Network",
      description: "Ethernet port not working in Dorm 401",
      priority: "Medium",
      status: "Resolved",
      createdAt: new Date("2024-01-12"),
    },
  ]

  for (const complaint of complaints) {
    await prisma.complaint.upsert({
      where: { id: complaint.id },
      update: {},
      create: complaint,
    })
  }

  // Seed Classrooms
  const classrooms = [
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

  for (const classroom of classrooms) {
    await prisma.classroom.upsert({
      where: { id: classroom.id },
      update: {},
      create: classroom,
    })
  }

  // Seed Alerts
  const alerts = [
    {
      title: "Power Outage in Block B",
      description: "Scheduled maintenance will cause power outage in Block B from 2:00 PM to 5:00 PM today. Please save your work and prepare accordingly.",
      urgency: "Critical",
      type: "Power",
      location: "Block B",
      postedBy: "Admin",
      postedAt: new Date(), // assuming '2 hours ago' is relative to now
      expiresAt: "Today, 5:00 PM",
    },
    {
      title: "Water Shutdown Notice",
      description: "Water supply will be temporarily suspended in Hostel Wing C for pipe repair work from 10:00 AM to 12:00 PM tomorrow.",
      urgency: "Warning",
      type: "Water",
      location: "Hostel Wing C",
      postedBy: "Maintenance Team",
      postedAt: new Date(), // assuming '5 hours ago'
      expiresAt: "Tomorrow, 12:00 PM",
    },
    {
      title: "Network Maintenance Scheduled",
      description: "Campus WiFi network will undergo scheduled maintenance this Saturday from 6:00 AM to 8:00 AM. Expect intermittent connectivity.",
      urgency: "Info",
      type: "Network",
      location: "Entire Campus",
      postedBy: "IT Department",
      postedAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
      expiresAt: "Saturday, 8:00 AM",
    },
    {
      title: "Fire Drill Announcement",
      description: "A fire drill will be conducted on Friday at 11:00 AM. All students and staff must evacuate buildings and assemble at designated points.",
      urgency: "Warning",
      type: "Safety",
      location: "Entire Campus",
      postedBy: "Safety Officer",
      postedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      expiresAt: "Friday, 12:00 PM",
    },
    {
      title: "Library Extended Hours",
      description: "The main library will have extended hours during exam week. Open from 7:00 AM to 12:00 AM from Monday to Friday.",
      urgency: "Info",
      type: "Announcement",
      location: "Main Library",
      postedBy: "Library Admin",
      postedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      expiresAt: "Next Friday",
    },
    {
      title: "Parking Lot Closure",
      description: "Parking Lot C will be closed for resurfacing work from Monday to Wednesday. Please use alternative parking areas.",
      urgency: "Info",
      type: "Facility",
      location: "Parking Lot C",
      postedBy: "Facilities Manager",
      postedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), // 4 days ago
      expiresAt: "Next Wednesday",
    },
  ]

  for (const alert of alerts) {
    await prisma.alert.create({
      data: alert,
    })
  }

  console.log('Seeding finished.')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
