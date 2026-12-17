import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { getEngineer } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { isValidPayuResponseHash } from "@/lib/payuHash";
import { fulfillResumeSessionBooking } from "@/lib/resumeSessionFulfillment";

export async function POST(request: NextRequest) {
  const contentType = request.headers.get("content-type") || "";

  // Razorpay JSON verification from browser checkout handler
  if (contentType.includes("application/json")) {
    try {
      const { user, error } = await getEngineer(false);
      if (error || !user) {
        return NextResponse.json(
          { success: false, message: error || "Unauthorized" },
          { status: 401 }
        );
      }

      const {
        bookingId,
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature,
      } = await request.json();

      if (
        typeof bookingId !== "string" ||
        typeof razorpay_order_id !== "string" ||
        typeof razorpay_payment_id !== "string" ||
        typeof razorpay_signature !== "string"
      ) {
        return NextResponse.json(
          { success: false, message: "Invalid payment verification payload." },
          { status: 400 }
        );
      }

      const expectedSignature = crypto
        .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest("hex");

      if (expectedSignature !== razorpay_signature) {
        return NextResponse.json(
          { success: false, message: "Invalid payment signature." },
          { status: 400 }
        );
      }

      const booking = await prisma.resumeSessionBooking.findUnique({
        where: { id: bookingId },
        select: { id: true, userId: true, razorpayOrderId: true },
      });

      if (
        !booking ||
        booking.userId !== user.id ||
        booking.razorpayOrderId !== razorpay_order_id
      ) {
        return NextResponse.json(
          { success: false, message: "Booking not found." },
          { status: 404 }
        );
      }

      const result = await fulfillResumeSessionBooking(booking.id, {
        razorpayPaymentId: razorpay_payment_id,
        razorpaySignature: razorpay_signature,
      });

      return NextResponse.json(
        { success: true, booking: result.booking },
        { status: 200 }
      );
    } catch (err) {
      console.error("Failed to verify Razorpay session payment:", err);
      return NextResponse.json(
        { success: false, message: "Internal server error" },
        { status: 500 }
      );
    }
  }

  // PayU POST form callback (surl / furl)
  try {
    const formData = await request.formData();
    const status = String(formData.get("status") || "");
    const txnid = String(formData.get("txnid") || "");
    const amount = String(formData.get("amount") || "");
    const productinfo = String(formData.get("productinfo") || "");
    const firstname = String(formData.get("firstname") || "");
    const email = String(formData.get("email") || "");
    const payuHash = String(formData.get("hash") || "");
    const mihpayid = String(formData.get("mihpayid") || "");
    const additionalCharges = formData.get("additionalCharges")
      ? String(formData.get("additionalCharges"))
      : null;

    const baseUrl = process.env.NEXTAUTH_URL || request.nextUrl.origin;

    const booking = await prisma.resumeSessionBooking.findUnique({
      where: { payuTransactionId: txnid },
      select: { id: true, amount: true, status: true },
    });

    if (!booking) {
      return NextResponse.redirect(
        new URL("/engineer/resume-checker?payment=not_found", baseUrl)
      );
    }

    const validHash = isValidPayuResponseHash({
      status,
      txnid,
      amount,
      productinfo,
      firstname,
      email,
      hash: payuHash,
      additionalCharges,
    });

    if (
      validHash &&
      Number(amount).toFixed(2) === booking.amount.toFixed(2) &&
      status === "success"
    ) {
      await fulfillResumeSessionBooking(booking.id, {
        payuPaymentId: mihpayid,
      });

      const successUrl = new URL("/engineer/resume-checker", baseUrl);
      successUrl.searchParams.set("sessionBookingId", booking.id);
      successUrl.searchParams.set("payment", "success");
      return NextResponse.redirect(successUrl);
    }

    if (validHash && booking.status === "PENDING_PAYMENT") {
      await prisma.resumeSessionBooking.update({
        where: { id: booking.id },
        data: { status: "FAILED" },
      });
    }

    const failedUrl = new URL("/engineer/resume-checker", baseUrl);
    failedUrl.searchParams.set("payment", "failed");
    return NextResponse.redirect(failedUrl);
  } catch (err) {
    console.error("Failed to verify PayU session payment:", err);
    const baseUrl = process.env.NEXTAUTH_URL || request.nextUrl.origin;
    return NextResponse.redirect(
      new URL("/engineer/resume-checker?payment=error", baseUrl)
    );
  }
}
