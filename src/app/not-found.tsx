import Link from "next/link";
import { services } from "@/data/services";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="container-site py-16 text-center lg:py-24">
      <p className="eyebrow">Page not found</p>
      <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">This page has sprung a leak</h1>
      <p className="mx-auto mt-3 max-w-md text-muted">
        The page you are looking for doesn&apos;t exist or has moved. Try one of our services below.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/">Go to home</ButtonLink>
        <ButtonLink href="/contact" variant="outline">
          Book free inspection
        </ButtonLink>
      </div>
      <ul className="mx-auto mt-10 flex max-w-2xl flex-wrap justify-center gap-2">
        {services.map((s) => (
          <li key={s.slug}>
            <Link
              href={`/services/${s.slug}`}
              className="inline-block rounded-full bg-pale px-3.5 py-1.5 text-[13px] font-semibold text-deep hover:bg-pale-200"
            >
              {s.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
