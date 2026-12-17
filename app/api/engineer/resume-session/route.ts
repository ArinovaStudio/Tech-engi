import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { getEngineer } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { razorpay } from "@/lib/razorpay";

const ALLOWED_DAYS = new Set(["Tomorrow", "This Sat", "This Sun"]);
const ALLOWED_WINDOWS = new Set(["10 AM – 1 PM", "7 – 10 PM"]);

export async function GET(req: NextRequest) {
  try {
    const { user, error } = await getEngineer(false);
    if (error || !user) {
      return NextResponse.json(
        { success: false, message: error || "Unauthorized" },
        { status: 401 }
      );
    }

    const id = req.nextUrl.searchParams.get("id");
    if (!id) {
      return NextResponse.json(
        { success: false, message: "Booking id required" },
        { status: 400 }
      );
    }

    const booking = await prisma.resumeSessionBooking.findUnique({
      where: { id },
      select: {
        id: true,
        userId: true,
        plan: true,
        selectedSession: true,
        amount: true,
        preferredDay: true,
        timeWindow: true,
        name: true,
        whatsapp: true,
        targetProjectIdea: true,
        targetRole: true,
        targetRoleLabel: true,
        resumeScore: true,
        status: true,
      },
    });

    if (!booking || booking.userId !== user.id) {
      return NextResponse.json(
        { success: false, message: "Booking not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, booking }, { status: 200 });
  } catch (err) {
    console.error("Failed to fetch resume session booking:", err);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const { user, error } = await getEngineer(false);
    if (error || !user) {
      return NextResponse.json(
        { success: false, message: error || "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const plan = body.plan === "FULL_SPRINT" ? "FULL_SPRINT" : "SINGLE_SESSION";
    const parsedSession = Number(body.selectedSession);
    const selectedSession =
      Number.isInteger(parsedSession) && parsedSession >= 1 && parsedSession <= 4
        ? parsedSession
        : 1;
    const amount = plan === "FULL_SPRINT" ? 2980 : 870;

    const preferredDay =
      typeof body.preferredDay === "string" && ALLOWED_DAYS.has(body.preferredDay)
        ? body.preferredDay
        : "";
    const timeWindow =
      typeof body.timeWindow === "string" && ALLOWED_WINDOWS.has(body.timeWindow)
        ? body.timeWindow
        : "";
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const whatsapp =
      typeof body.whatsapp === "string" ? body.whatsapp.trim() : "";
    const whatsappDigits = whatsapp.replace(/\D/g, "");
    const targetProjectIdea =
      typeof body.targetProjectIdea === "string"
        ? body.targetProjectIdea.trim().slice(0, 300)
        : "";
    const targetRole =
      typeof body.targetRole === "string"
        ? body.targetRole.trim().slice(0, 40)
        : "BACKEND";
    const targetRoleLabel =
      typeof body.targetRoleLabel === "string"
        ? body.targetRoleLabel.trim().slice(0, 80)
        : "Backend Developer";
    const resumeScore =
      typeof body.resumeScore === "number" && Number.isFinite(body.resumeScore)
        ? Math.max(0, Math.min(100, Math.round(body.resumeScore)))
        : 0;

    if (!preferredDay || !timeWindow) {
      return NextResponse.json(
        { success: false, message: "Please select a preferred day and time window." },
        { status: 400 }
      );
    }

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { success: false, message: "Please enter your full name." },
        { status: 400 }
      );
    }

    if (whatsappDigits.length < 10 || whatsappDigits.length > 15) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid 10-digit WhatsApp number." },
        { status: 400 }
      );
    }

    const gateway = process.env.NEXT_PUBLIC_GATEWAY || "RAZORPAY";
    const baseUrl = process.env.NEXTAUTH_URL || req.nextUrl.origin;

    if (gateway === "PAYU") {
      const txnid = `RS${Date.now()}${Math.floor(Math.random() * 1000)}`;
      const amountStr = amount.toFixed(2);
      const productInfo = `ResumeSession_${plan}`;
      const firstName = name.split(" ")[0] || "Engineer";

      const hashString = `${process.env.PAYU_MERCHANT_KEY}|${txnid}|${amountStr}|${productInfo}|${firstName}|${user.email}|||||||||||${process.env.PAYU_MERCHANT_SALT}`;
      const hash = crypto.createHash("sha512").update(hashString).digest("hex");

      const booking = await prisma.resumeSessionBooking.create({
        data: {
          userId: user.id,
          plan,
          selectedSession,
          amount,
          preferredDay,
          timeWindow,
          name,
          whatsapp,
          targetProjectIdea: targetProjectIdea || null,
          targetRole,
          targetRoleLabel,
          resumeScore,
          status: "PENDING_PAYMENT",
          paymentGateway: "PAYU",
          payuTransactionId: txnid,
          payuHash: hash,
        },
      });

      const actionUrl =
        process.env.PAYU_TEST_SANDBOX === "true"
          ? "https://test.payu.in/_payment"
          : "https://secure.payu.in/_payment";

      const callbackUrl = `${baseUrl}/api/engineer/resume-session/verify`;

      return NextResponse.json(
        {
          success: true,
          gateway: "PAYU",
          bookingId: booking.id,
          data: {
            key: process.env.PAYU_MERCHANT_KEY,
            txnid,
            amount: amountStr,
            productinfo: productInfo,
            firstname: firstName,
            email: user.email,
            phone: whatsappDigits,
            hash,
            surl: callbackUrl,
            furl: callbackUrl,
            actionUrl,
          },
        },
        { status: 201 }
      );
    }

    // Razorpay inline order flow
    const order = await razorpay.orders.create({
      amount: amount * 100,
      currency: "INR",
      receipt: `rs_${Date.now()}`,
      notes: {
        type: "RESUME_SESSION",
        plan,
        selectedSession: String(selectedSession),
      },
    });

    const booking = await prisma.resumeSessionBooking.create({
      data: {
        userId: user.id,
        plan,
        selectedSession,
        amount,
        preferredDay,
        timeWindow,
        name,
        whatsapp,
        targetProjectIdea: targetProjectIdea || null,
        targetRole,
        targetRoleLabel,
        resumeScore,
        status: "PENDING_PAYMENT",
        paymentGateway: "RAZORPAY",
        razorpayOrderId: order.id,
      },
    });

    return NextResponse.json(
      {
        success: true,
        gateway: "RAZORPAY",
        bookingId: booking.id,
        order,
        prefill: {
          name,
          email: user.email,
          contact: whatsappDigits,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Failed to create resume session checkout:", err);
    return NextResponse.json(
      {
        success: false,
        message: "Could not start payment checkout. Please retry.",
      },
      { status: 500 }
    );
  }
}
