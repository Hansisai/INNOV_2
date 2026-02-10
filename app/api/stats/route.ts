import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
    try {
        const [complaintsCount, activeMaintenanceCount, classroomsTotal, classroomsAvailable, alertsCount] = await prisma.$transaction([
            prisma.complaint.count(),
            prisma.complaint.count({ where: { status: 'In Progress' } }), // Mapping 'Active Maintenance' to 'In Progress' complaints or classrooms?
            // Actually 'Active Maintenance' in dashboard probably referred to maintenance requests or similar. Let's use 'In Progress' complaints for now.
            prisma.classroom.count(),
            prisma.classroom.count({ where: { status: 'Available' } }),
            prisma.alert.count({ where: { urgency: 'Critical' } }), // Dashboard says 'Emergency Alerts', maybe count critical ones
        ])

        // For classrooms, the dashboard showed 'Available Classrooms' count.

        return NextResponse.json({
            complaints: complaintsCount,
            activeMaintenance: activeMaintenanceCount,
            availableClassrooms: classroomsAvailable,
            criticalAlerts: alertsCount,
        })
    } catch (error) {
        console.error("Stats API Error:", error)
        // Log to file for debugging
        const fs = require('fs')
        try {
            fs.appendFileSync('api_error.log', `${new Date().toISOString()} - ${error}\n${JSON.stringify(error, null, 2)}\n\n`)
        } catch (e) {
            console.error("Failed to write log", e)
        }
        return NextResponse.json({ error: 'Failed to fetch stats', details: String(error) }, { status: 500 })
    }
}
