import { NextRequest, NextResponse } from "next/server";
import { getAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

function buildTimeline(
  entries: { createdAt: Date; userId: string }[],
  days = 14
) {
  const now = new Date();
  const buckets = new Map<
    string,
    { label: string; checks: number; userSet: Set<string> }
  >();

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const label = d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
    });
    buckets.set(key, { label, checks: 0, userSet: new Set<string>() });
  }

  for (const row of entries) {
    const key = row.createdAt.toISOString().slice(0, 10);
    const bucket = buckets.get(key);
    if (bucket) {
      bucket.checks += 1;
      bucket.userSet.add(row.userId);
    }
  }

  return Array.from(buckets.entries()).map(([date, val]) => ({
    date,
    label: val.label,
    checks: val.checks,
    uniqueUsers: val.userSet.size,
  }));
}

export async function GET() {
  try {
    const { error } = await getAdmin();
    if (error) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const fourteenDaysAgo = new Date();
    fourteenDaysAgo.setDate(fourteenDaysAgo.getDate() - 13);
    fourteenDaysAgo.setHours(0, 0, 0, 0);

    const [grouped, recentEntries] = await Promise.all([
      prisma.resumeCheckUsage.groupBy({
        by: ["userId"],
        _count: { id: true },
        _max: { createdAt: true },
        orderBy: { _count: { id: "desc" } },
      }),
      prisma.resumeCheckUsage.findMany({
        where: { createdAt: { gte: fourteenDaysAgo } },
        select: { createdAt: true, userId: true },
        orderBy: { createdAt: "asc" },
      }),
    ]);

    const timeline = buildTimeline(recentEntries, 14);

    if (grouped.length === 0) {
      return NextResponse.json(
        {
          success: true,
          totalChecks: 0,
          uniqueUsers: 0,
          users: [],
          timeline,
        },
        { status: 200 }
      );
    }

    const userIds = grouped.map((g) => g.userId);
    const [users, latestEntries] = await Promise.all([
      prisma.user.findMany({
        where: { id: { in: userIds } },
        select: {
          id: true,
          name: true,
          email: true,
          image: true,
        },
      }),
      prisma.resumeCheckUsage.findMany({
        where: { userId: { in: userIds } },
        orderBy: { createdAt: "desc" },
        distinct: ["userId"],
        select: {
          userId: true,
          targetRole: true,
          experienceLevel: true,
        },
      }),
    ]);

    const userMap = new Map(users.map((u) => [u.id, u]));
    const latestMap = new Map(latestEntries.map((e) => [e.userId, e]));

    const rows = grouped.map((g) => {
      const u = userMap.get(g.userId);
      const latest = latestMap.get(g.userId);
      return {
        userId: g.userId,
        name: u?.name || "Unnamed Engineer",
        email: u?.email || "",
        image: u?.image || null,
        usageCount: g._count.id,
        lastUsedAt: g._max.createdAt,
        lastTargetRole: latest?.targetRole || null,
        lastExperienceLevel: latest?.experienceLevel || null,
      };
    });

    const totalChecks = rows.reduce((sum, r) => sum + r.usageCount, 0);

    return NextResponse.json(
      {
        success: true,
        totalChecks,
        uniqueUsers: rows.length,
        users: rows,
        timeline,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("Failed to load resume usage stats:", err);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { error } = await getAdmin();
    if (error) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const sp = req.nextUrl.searchParams;
    const userId = sp.get("userId");
    const clearAll = sp.get("all") === "true";

    if (clearAll) {
      const result = await prisma.resumeCheckUsage.deleteMany();
      return NextResponse.json(
        { success: true, deleted: result.count },
        { status: 200 }
      );
    }

    if (userId) {
      const result = await prisma.resumeCheckUsage.deleteMany({
        where: { userId },
      });
      return NextResponse.json(
        { success: true, deleted: result.count },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { success: false, message: "Specify userId or all=true" },
      { status: 400 }
    );
  } catch (err) {
    console.error("Failed to delete resume usage stats:", err);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
