"use client";

import { useState, useEffect } from "react";

import { Sparkles, Loader2 } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { generateReviewSummery } from "@/lib/actions/review.actions";

function ReviewSummary({ productId }: { productId: string }) {
  const [summary, setSummary] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function loadSummary() {
      try {
        setLoading(true);
        setError("");
        const result = await generateReviewSummery({ productId });
        if (result.success && result.summary) {
          setSummary(result.summary);
        } else {
          setError(result.message || "There is no summary.");
        }
      } catch (error) {
        setError("AI error");
        console.log(error);
      } finally {
        setLoading(false);
      }
    }

    loadSummary();
  }, [productId]);

  if (loading) {
    return (
      <Card className="border-primary/20 bg-linear-to-br from-primary/5 to-primary/10">
        <CardContent className="pt-6">
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin" />
            Generate summary ...
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error || !summary) return null;

  return (
    <Card className="border-primary/20 bg-linear-to-br from-primary/5 to-primary/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Sparkles className="h-5 w-5 text-primary" />
          AI Analysis
        </CardTitle>
      </CardHeader>
      <CardContent>
        <span className="text-sm leading-relaxed text-foreground/90">
          {summary}
        </span>
      </CardContent>
    </Card>
  );
}

export default ReviewSummary;
