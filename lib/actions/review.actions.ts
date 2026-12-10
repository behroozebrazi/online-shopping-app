"use server";

import { revalidatePath } from "next/cache";

import { z } from "zod";

import { generateText } from "ai";
import { createOpenAI } from "@ai-sdk/openai";

import { prisma } from "../../lib/prisma";

import { auth } from "@/auth";

import { insertReviewSchema } from "../validators";

export async function createReview(data: z.infer<typeof insertReviewSchema>) {
  try {
    const session = await auth();
    if (!session) throw new Error("User is not authentication");

    const review = insertReviewSchema.parse({
      ...data,
      userId: session.user?.id,
    });

    const product = await prisma.product.findFirst({
      where: { id: review.productId },
    });
    if (!product) throw new Error("Product not found");

    await prisma.$transaction(async (tx) => {
      await tx.review.create({ data: review });
    });

    revalidatePath(`/product/${product.slug}`);

    return { success: true, message: "Review updated" };
  } catch (error) {
    return { success: false, message: String(error) };
  }
}

export async function getReviews({ productId }: { productId: string }) {
  const data = await prisma.review.findMany({
    where: { productId: productId },
    include: { user: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
  });

  return { data };
}

export async function generateReviewSummery({
  productId,
}: {
  productId: string;
}) {
  try {
    const reviews = await prisma.review.findMany({
      where: { productId: productId },
      include: { user: { select: { name: true } } },
      orderBy: { createdAt: "desc" },
    });

    if (reviews.length === 0)
      return {
        success: false,
        message: "No review has been written.",
        summary: "",
      };

    const reviewText = reviews
      .map(
        (review, index) =>
          `User ${index}\nTitle: ${review.title}\nDescription: ${review.description}\n`,
      )
      .join("\n");

    // create a client for OpenAI
    const openAI = createOpenAI({ apiKey: process.env.OPENAI_API_KEY });

    // creata prompt
    const { text } = await generateText({
      model: openAI("gpt-6-astra"),
      prompt: `Summarize these descriptions, and find Cons and Pros: \n${reviewText}`,
    });

    return { success: true, message: "Summary was done.", summary: text };
  } catch (error) {
    return { success: false, message: String(error), summary: "" };
  }
}
