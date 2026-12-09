"use client";

import Link from "next/link";
import { useState } from "react";

import ReviewForm from "./reviewForm";

import { type Review } from "@/types";

function ReviewList({
  userId,
  productId,
  productSlug,
}: {
  userId: string;
  productId: string;
  productSlug: string;
}) {
  const [reviews, setReviews] = useState<Review[]>([]);

  return (
    <div className="space-y-4">
      {reviews.length === 0 && <div>There is no review</div>}
      {userId ? (
        <ReviewForm
          userId={userId}
          productId={productId}
          onReviewSubmitted={() => {}}
        />
      ) : (
        <div>
          <Link
            href={`/sign-in?callbackUrl=/product/${productSlug}`}
            className="text-blue-400 px-2"
          >
            Login
          </Link>{" "}
          for review
        </div>
      )}
    </div>
  );
}

export default ReviewList;
