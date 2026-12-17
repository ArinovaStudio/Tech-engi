import { NextRequest, NextResponse } from "next/server";
import { getEngineer } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { parseResumeFile } from "@/lib/resumeParser";
import {
  analyzeResume,
  EXPERIENCE_LEVELS,
  TARGET_ROLES,
  type ExperienceTier,
  type TargetRole,
} from "@/lib/resumeAnalyzer";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

export async function POST(req: NextRequest) {
  try {
    const { user, error } = await getEngineer(false);
    if (error || !user) {
      return NextResponse.json(
        { success: false, message: error || "Unauthorized" },
        { status: 401 }
      );
    }

    const formData = await req.formData();
    const file = formData.get("resume") as File | null;
    const rawRole = String(formData.get("targetRole") || "BACKEND");
    const rawExp = String(formData.get("experienceLevel") || "FRESHER");
    const jobDescription = String(formData.get("jobDescription") || "").slice(0, 4000);

    if (!file || typeof file === "string") {
      return NextResponse.json(
        { success: false, message: "Please upload a PDF or DOCX resume file." },
        { status: 400 }
      );
    }

    if (file.size === 0) {
      return NextResponse.json(
        { success: false, message: "Uploaded file is empty." },
        { status: 400 }
      );
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { success: false, message: "Resume file size must not exceed 5 MB." },
        { status: 400 }
      );
    }

    const validRole = TARGET_ROLES.some((r) => r.value === rawRole)
      ? (rawRole as TargetRole)
      : "BACKEND";
    const validExp = EXPERIENCE_LEVELS.some((e) => e.value === rawExp)
      ? (rawExp as ExperienceTier)
      : "FRESHER";

    const buffer = Buffer.from(await file.arrayBuffer());
    const parsed = parseResumeFile(buffer, file.name);
    const report = analyzeResume(parsed, validRole, validExp, jobDescription);

    // Record usage metadata only (who + how many times, never resume text/file)
    try {
      await prisma.resumeCheckUsage.create({
        data: {
          userId: user.id,
          targetRole: validRole,
          experienceLevel: validExp,
          fileType: parsed.fileType,
          score: report.overallScore,
        },
      });
    } catch (usageErr) {
      console.error("Failed to record resume check usage:", usageErr);
    }

    return NextResponse.json({ success: true, report }, { status: 200 });
  } catch (err: unknown) {
    const message =
      err instanceof Error
        ? err.message
        : "Failed to analyze resume. Please upload a valid PDF or DOCX.";
    return NextResponse.json({ success: false, message }, { status: 400 });
  }
}
