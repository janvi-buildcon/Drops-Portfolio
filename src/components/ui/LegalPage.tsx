import type { ReactNode } from "react";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="container-site max-w-3xl py-10 lg:py-14">
      <h1 className="text-3xl font-extrabold">{title}</h1>
      <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-ink [&_h2]:mt-8 [&_h2]:text-lg [&_h2]:font-bold">
        {children}
      </div>
    </div>
  );
}
