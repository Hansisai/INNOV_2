import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { verifyToken } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get("auth-token")?.value
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const payload = await verifyToken(token)
    if (!payload) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        department: true,
        emailNotifications: true,
        pushNotifications: true,
        dailySummary: true,
        maintenanceUpdates: true,
        theme: true,
        compactMode: true,
      },
    })

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    return NextResponse.json({ user })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch profile" }, { status: 500 })
  }
}

export async function PATCH(request: Request) {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get("auth-token")?.value
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const payload = await verifyToken(token)
    if (!payload) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const {
      name,
      email,
      department,
      emailNotifications,
      pushNotifications,
      dailySummary,
      maintenanceUpdates,
      theme,
      compactMode,
    } = body

    const data: Record<string, unknown> = {}
    if (name !== undefined) data.name = name
    if (email !== undefined) data.email = email
    if (department !== undefined) data.department = department
    if (emailNotifications !== undefined) data.emailNotifications = emailNotifications
    if (pushNotifications !== undefined) data.pushNotifications = pushNotifications
    if (dailySummary !== undefined) data.dailySummary = dailySummary
    if (maintenanceUpdates !== undefined) data.maintenanceUpdates = maintenanceUpdates
    if (theme !== undefined) data.theme = theme
    if (compactMode !== undefined) data.compactMode = compactMode

    const user = await prisma.user.update({
      where: { id: payload.userId },
      data,
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        department: true,
        emailNotifications: true,
        pushNotifications: true,
        dailySummary: true,
        maintenanceUpdates: true,
        theme: true,
        compactMode: true,
      },
    })

    return NextResponse.json({ user })
  } catch (error) {
    console.error("User update error:", error)
    return NextResponse.json(
      { error: "Failed to update profile" },
      { status: 500 }
    )
  }
}

