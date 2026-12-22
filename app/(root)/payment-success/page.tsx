"use client";

import { Suspense } from "react";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { Button } from "@/components/ui/button";

function PaymentResult() {
  const searchParams = useSearchParams();
  const status = searchParams.get("status");

  let message = "";

  switch (status) {
    case "ok":
      message = "OK";
      break;

    case "failed":
      message = "Failed";
      break;

    case "canceled":
      message = "Canceled";
      break;

    case "notfound":
      message = "Not Found";
      break;
    default:
      message = "Error";
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <h1 className="text-2xl font-bold mb-4">Payment result</h1>
      <p className="text-lg text-center">{message}</p>

      <div className="flex gap-2 mt-6">
        <Button nativeButton={false} render={<Link href="/user/orders" />}>
          My Orders
        </Button>
        <Button
          variant="outline"
          nativeButton={false}
          render={<Link href="/" />}
        >
          Back to Home
        </Button>
      </div>
    </div>
  );
}

function PaymentSuccessPage() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <PaymentResult />
    </Suspense>
  );
}

export default PaymentSuccessPage;
