import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url)
        const status = searchParams.get('status')
        const type = searchParams.get('type')

        const where: any = {}
        if (status && status !== 'all') where.status = { equals: status, mode: 'insensitive' } // simple mapping, adjust if case needed
        if (type && type !== 'all') where.issueType = { equals: type, mode: 'insensitive' }

        const complaints = await prisma.complaint.findMany({
            where,
            orderBy: { createdAt: 'desc' },
        })

        return NextResponse.json(complaints)
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch complaints' }, { status: 500 })
    }
}

export async function PATCH(request: Request) {
    try {
        const body = await request.json()
        const { id, status } = body

        if (!id) {
            return NextResponse.json({ error: 'Complaint ID required' }, { status: 400 })
        }

        const complaint = await prisma.complaint.update({
            where: { id },
            data: { status },
        })

        return NextResponse.json(complaint)
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update complaint' }, { status: 500 })
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { studentName, issueType, description, priority } = body

        const complaint = await prisma.complaint.create({
            data: {
                studentName,
                issueType,
                description,
                priority,
                status: 'Pending',
            },
        })

        return NextResponse.json(complaint, { status: 201 })
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create complaint' }, { status: 500 })
    }
}
