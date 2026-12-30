"use client";

import { useId, useState } from "react";
import type { Service } from "@/data/services";
import { ButtonLink } from "@/components/ui/Button";
import { formatINR } from "@/lib/utils";

/**
 * Indicative estimate. Shows a figure only when `calculator.ratePerSqFt` is configured
 * in src/data/services.ts — no rate is ever invented here.
 */
export function EstimateCalculator({ service }: { service: Service }) {
  const { calculator } = service;
  const [area, setArea] = useState("1200");
  const inputId = useId();
  const areaNum = Number(area.replace(/,/g, ""));
  const validArea = Number.isFinite(areaNum) && areaNum > 0;
  const rate = calculator.ratePerSqFt;
  const estimate = rate !== null && validArea ? areaNum * rate : null;

  const quoteHref = `/contact?service=${service.slug}${validArea ? `&area=${encodeURIComponent(`${areaNum} sq ft`)}` : ""}`;

  return (
    <section
      aria-labelledby={`${inputId}-title`}
      className="rounded-[var(--radius-card)] bg-deep p-5 text-white sm:p-6"
    >
      <h2 id={`${inputId}-title`} className="text-lg font-bold text-white">
        Estimate calculator
      </h2>
      <dl className="mt-3 divide-y divide-white/15 text-sm">
        <div className="flex items-center justify-between gap-4 py-2.5">
          <dt>
            <label htmlFor={inputId} className="text-white/85">
              {calculator.areaLabel} (sq ft)
            </label>
          </dt>
          <dd>
            <input
              id={inputId}
              inputMode="numeric"
              value={area}
              onChange={(e) => setArea(e.target.value.replace(/[^\d,]/g, ""))}
              className="w-28 rounded-md border border-white/25 bg-white/10 px-2.5 py-1.5 text-right font-bold text-white outline-none focus:border-aqua"
            />
          </dd>
        </div>
        <div className="flex justify-between gap-4 py-2.5">
          <dt className="text-white/85">System</dt>
          <dd className="font-bold">{calculator.systemName}</dd>
        </div>
        <div className="flex justify-between gap-4 py-2.5">
          <dt className="text-white/85">Rate (indicative)</dt>
          <dd className="text-right font-bold">
            {rate !== null ? `${formatINR(rate)} / sq ft` : "Rate shared after site inspection"}
          </dd>
        </div>
        {estimate !== null && (
          <div className="flex justify-between gap-4 py-2.5">
            <dt className="text-white/85">Indicative estimate</dt>
            <dd className="font-bold" aria-live="polite">
              {formatINR(estimate)}
            </dd>
          </div>
        )}
        <div className="flex justify-between gap-4 py-2.5">
          <dt className="text-white/85">Warranty</dt>
          <dd className="font-bold">{calculator.warranty}</dd>
        </div>
      </dl>
      <ButtonLink href={quoteHref} className="mt-4">
        Get exact quote
      </ButtonLink>
      <p className="mt-2 text-[12px] text-white/70">Final rate after site inspection</p>
    </section>
  );
}
