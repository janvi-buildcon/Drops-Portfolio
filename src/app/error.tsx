"use client";

import { site } from "@/data/site";
import { Button, ButtonLink } from "@/components/ui/Button";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="container-site py-16 text-center lg:py-24">
      <h1 className="text-3xl font-extrabold">Something went wrong</h1>
      <p className="mx-auto mt-3 max-w-md text-muted">
        Please try again. If the problem continues, call us on {site.phone.display}.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button onClick={reset}>Try again</Button>
        <ButtonLink href={site.phone.href} variant="outline">
          Call {site.phone.display}
        </ButtonLink>
      </div>
    </div>
  );
}
