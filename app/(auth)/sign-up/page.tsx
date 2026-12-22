import { Suspense } from "react";

import { redirect } from "next/navigation";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { auth } from "@/auth";

import SignUpForm from "./signUpForm";

type SignUpPageProps = { searchParams: Promise<{ callbackUrl?: string }> };

function SignUpPage(props: SignUpPageProps) {
  return (
    <Suspense fallback={<p className="w-full text-center">Loading...</p>}>
      <SignUpContent searchParams={props.searchParams} />
    </Suspense>
  );
}

async function SignUpContent(props: SignUpPageProps) {
  const session = await auth();

  const { callbackUrl } = await props.searchParams;

  if (session) {
    return redirect(callbackUrl || "/");
  }

  return (
    <div className="flex items-center justify-center min-h-screen w-full ">
      <Card className="max-w-md w-full px-5">
        <CardHeader className="space-y-4">
          <CardTitle className="tect-center">Register</CardTitle>
        </CardHeader>
        <SignUpForm />
        <CardContent className="space-y-4"></CardContent>
      </Card>
    </div>
  );
}
export default SignUpPage;
