import Link from "next/link";

import { Button } from "@/components/ui/button";

function UnauthorizedPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <h1 className="text-2xl font-bold">You don’t have access to this page</h1>
      <Button nativeButton={false} render={<Link href="/" />}>
        Back to Home
      </Button>
    </div>
  );
}

export default UnauthorizedPage;
