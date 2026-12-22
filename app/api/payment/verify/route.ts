import { NextRequest, NextResponse } from "next/server";

import ZarinpalCheckout from "zarinpal-checkout";

import { prisma } from "@/lib/prisma";

// this is a code from a bank or a payment portal provider
const ZARINPAL_MERCHANT_ID =
  process.env.ZARINPAL_MERCHANT_ID || "00000000-0000-0000-0000-000000000000"; // sandbox placeholder

const zarinpal = ZarinpalCheckout.create(ZARINPAL_MERCHANT_ID, true);

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);

    const authority = searchParams.get("Authority");
    const status = searchParams.get("Status");
    const orderId = searchParams.get("orderId");

    if (!authority || !orderId) {
      return NextResponse.redirect(
        new URL("/payment-success?status=error", req.url),
      );
    }

    const order = await prisma.order.findFirst({ where: { id: orderId } });

    if (!order) {
      return NextResponse.redirect(
        new URL("/payment-success?status=notfound", req.url),
      );
    }

    if (status === "OK") {
      const result = await zarinpal.PaymentVerification({
        Amount: order.totalPrice,
        Authority: authority,
      });

      if (result.status === 100) {
        await prisma.order.update({
          where: { id: orderId },
          data: {
            isPaid: true,
            paidAt: new Date(),
            paymentResult: {
              refId: result.refId,
              authority: authority,
              status: result.status,
            },
          },
        });

        return NextResponse.redirect(
          new URL("/payment-success?status=ok", req.url),
        );
      } else {
        return NextResponse.redirect(
          new URL("/payment-success?status=failed", req.url),
        );
      }
    } else {
      return NextResponse.redirect(
        new URL("/payment-success?status=canceled", req.url),
      );
    }
  } catch (error) {
    return NextResponse.redirect(
      new URL(`/payment-success?status=${error}`, req.url),
    );
  }
}
