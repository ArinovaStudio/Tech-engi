import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { computeProfileCompletion } from "@/lib/profileCompletion";

export async function GET() {
  try {
    const { user, error } = await getUser();
    if (error || !user) {
      return NextResponse.json(
        { success: false, message: error || "Unauthorized" },
        { status: 401 }
      );
    }

    const fullUser = await prisma.user.findUnique({
      where: { id: user.id },
      select: {
        id: true,
        role: true,
        name: true,
        phone: true,
        whatsapp: true,
        bio: true,
        image: true,
        engineerProfile: {
          select: {
            status: true,
            rejectionReason: true,
            qualification: true,
            yearsOfExperience: true,
            idType: true,
            idNumber: true,
            idFile: true,
            skills: true,
            github: true,
            linkedin: true,
            portfolio: true,
          },
        },
        clientProfile: {
          select: {
            expertise: true,
          },
        },
        payoutDetail: {
          select: {
            preferredMethod: true,
            upiId: true,
            accountNumber: true,
            ifscCode: true,
            bankName: true,
            accountHolder: true,
          },
        },
      },
    });

    if (!fullUser) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    const completion = computeProfileCompletion(fullUser);

    return NextResponse.json(
      { success: true, userId: fullUser.id, ...completion },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
