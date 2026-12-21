import { NextResponse } from "next/server";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { prisma } from "@/lib/prisma";
import { getAdmin } from "@/lib/auth";

function escapeCsvValue(value: string | null | undefined): string {
  const str = value ?? "";
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export async function GET() {
  try {

    const engineers = await prisma.user.findMany({
      where: {
        role: "ENGINEER",
      },
      select: {
        name: true,
        email: true,
        phone: true,
      },
      orderBy: [{ name: "asc" }, { email: "asc" }],
    });

    const header = "name,email,phone";
    const rows = engineers.map((engineer) =>
      [
        escapeCsvValue(engineer.name),
        escapeCsvValue(engineer.email),
        escapeCsvValue(engineer.phone),
      ].join(",")
    );

    const csvContent = [header, ...rows].join("\n") + "\n";

    const libDir = path.join(process.cwd(), "lib");
    await mkdir(libDir, { recursive: true });
    const filePath = path.join(libDir, "engineers.csv");
    await writeFile(filePath, csvContent, "utf8");

    return NextResponse.json(
      {
        success: true,
        count: engineers.length,
        filePath: "lib/engineers.csv",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("EXPORT ENGINEERS CSV ERROR:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
