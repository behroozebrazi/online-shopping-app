"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Calendar, User } from "lucide-react";

import { getReviews } from "@/lib/actions/review.actions";

import ReviewForm from "./reviewForm";

import ReviewSummary from "./reviewSummary";

import { formatDate } from "@/lib/utils";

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

  useEffect(() => {
    async function loadReviews() {
      const res = await getReviews({ productId });
      setReviews(res.data);
    }
    loadReviews();
  }, [productId]);

  async function reload() {
    const res = await getReviews({ productId });
    setReviews([...res.data]);
  }

  return (
    <div className="space-y-4">
      {reviews.length > 0 && <ReviewSummary productId={productId} />}

      {reviews.length === 0 && <div>There is no review</div>}
      {userId ? (
        <ReviewForm
          userId={userId}
          productId={productId}
          onReviewSubmitted={reload}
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

      <div className="flex flex-col gap-3">
        {reviews.map((review) => (
          <Card key={review.id}>
            <CardHeader>
              <div className="flex justify-between">
                <CardTitle>{review.title}</CardTitle>
              </div>
              <CardDescription>{review.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex space-x-4 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <User className="mr-1 h-3 w-3" />
                  {review.user ? review.user.name : "User"}
                </div>
                <div className="flex items-center">
                  <Calendar className="mr-1 h-3 w-3" />
                  {formatDate(review.createdAt)}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default ReviewList;
