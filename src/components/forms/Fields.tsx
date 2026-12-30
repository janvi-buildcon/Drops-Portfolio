import { ChevronDown } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Shell = { id: string; label: string; error?: string; hint?: ReactNode; className?: string; optional?: boolean };

function FieldShell({ id, label, error, hint, className, optional, children }: Shell & { children: ReactNode }) {
  return (
    <div className={className}>
      <div
        className={cn(
          "rounded-[var(--radius-btn)] border bg-white px-3 pt-1.5 pb-1 transition-colors",
          "focus-within:border-aqua-700 focus-within:ring-2 focus-within:ring-aqua/40",
          error ? "border-before" : "border-line",
        )}
      >
        <label htmlFor={id} className="block text-[11px] font-medium text-muted">
          {label}
          {optional && <span className="font-normal"> (optional)</span>}
        </label>
        {children}
      </div>
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-[13px] font-medium text-before">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1 text-[12px] text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

const controlClass =
  "block w-full bg-transparent pb-1 text-[15px] font-semibold text-ink outline-none placeholder:font-normal placeholder:text-muted/70 focus-visible:outline-none";

function describedBy(id: string, error?: string, hint?: ReactNode) {
  return error ? `${id}-error` : hint ? `${id}-hint` : undefined;
}

export function TextField({
  id,
  label,
  error,
  hint,
  className,
  optional,
  ...input
}: Shell & Omit<ComponentProps<"input">, "id" | "className">) {
  return (
    <FieldShell id={id} label={label} error={error} hint={hint} className={className} optional={optional}>
      <input
        id={id}
        name={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(controlClass, "h-7")}
        {...input}
      />
    </FieldShell>
  );
}

export function SelectField({
  id,
  label,
  error,
  hint,
  className,
  optional,
  options,
  placeholder,
  ...select
}: Shell & Omit<ComponentProps<"select">, "id" | "className"> & { options: readonly string[]; placeholder?: string }) {
  return (
    <FieldShell id={id} label={label} error={error} hint={hint} className={className} optional={optional}>
      <div className="relative">
        <select
          id={id}
          name={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, error, hint)}
          className={cn(controlClass, "h-7 cursor-pointer appearance-none pr-6")}
          {...select}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <ChevronDown
          size={16}
          aria-hidden="true"
          className="pointer-events-none absolute top-1 right-0 text-deep"
        />
      </div>
    </FieldShell>
  );
}

export function TextAreaField({
  id,
  label,
  error,
  hint,
  className,
  optional,
  ...textarea
}: Shell & Omit<ComponentProps<"textarea">, "id" | "className">) {
  return (
    <FieldShell id={id} label={label} error={error} hint={hint} className={className} optional={optional}>
      <textarea
        id={id}
        name={id}
        rows={3}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(controlClass, "resize-y pt-0.5")}
        {...textarea}
      />
    </FieldShell>
  );
}
