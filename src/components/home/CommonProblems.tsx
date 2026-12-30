import Image from "next/image";
import { commonProblems } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import { ProblemIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { whatsappMessages, whatsappUrl } from "@/lib/whatsapp";

export function CommonProblems() {
  return (
    <section className="bg-deep py-14 lg:py-20" aria-labelledby="problems-title">
      <div className="container-site grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] bg-deep-800">
          <Image
            src={commonProblems.image}
            alt={commonProblems.imageAlt}
            fill
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <p className="eyebrow text-aqua">{commonProblems.eyebrow}</p>
          <h2 id="problems-title" className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
            {commonProblems.title}
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {commonProblems.items.map((p) => (
              <li
                key={p.label}
                className="flex items-center gap-3 rounded-[10px] border border-white/10 bg-deep-800 px-4 py-3 text-sm font-medium text-white"
              >
                <ProblemIcon name={p.icon} size={18} className="shrink-0 text-aqua" />
                {p.label}
              </li>
            ))}
          </ul>
          <ButtonLink href={whatsappUrl(whatsappMessages.photo)} className="mt-6">
            <WhatsAppIcon />
            {commonProblems.cta}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
