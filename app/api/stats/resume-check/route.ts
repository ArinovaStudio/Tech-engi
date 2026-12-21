import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isResumeCheckNew } from "@/lib/resumeLaunch";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const now = Date.now();
    const fortyEightHoursAgo = new Date(now - 48 * 60 * 60 * 1000);
    const sevenDaysAgo = new Date(now - 7 * 24 * 60 * 60 * 1000);

    const [checks48h, bookings7d, seniorsOnline] = await Promise.all([
      prisma.resumeCheckUsage.count({
        where: { createdAt: { gte: fortyEightHoursAgo } },
      }),
      prisma.resumeSessionBooking.count({
        where: {
          status: "PAID",
          createdAt: { gte: sevenDaysAgo },
        },
      }),
      prisma.engineerProfile.count({
        where: { status: "APPROVED" },
      }),
    ]);

    return NextResponse.json(
      {
        success: true,
        checks_48h: checks48h,
        bookings_7d: bookings7d,
        seniors_online: seniorsOnline,
        isNew: isResumeCheckNew(now),
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("Failed to fetch resume-check stats:", err);
    return NextResponse.json(
      {
        success: false,
        checks_48h: 0,
        bookings_7d: 0,
        seniors_online: 0,
        isNew: isResumeCheckNew(),
      },
      { status: 200 }
    );
  }
}
