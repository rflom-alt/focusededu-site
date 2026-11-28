import Image from "next/image";
import Link from "@/components/AppLink";
import { ArrowRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { SiteContent } from "@/lib/content";

/**
 * The home page's first screen: the buyer's problem in their words, one main action, a named signed
 * letter beside it, and a path for each kind of reader. The reader picks the path; nothing here guesses
 * who they are. Each path link carries data-reader-path so AnalyticsEvents can count which one is chosen.
 */
export function Hero({
  hero,
  cta,
}: {
  hero: SiteContent["hero"];
  cta: SiteContent["cta"];
}) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-navy-950 pt-24 pb-12 sm:pt-28 lg:pt-28 lg:pb-16 xl:pt-36"
    >
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
        <div>
          <Eyebrow tone="light">{hero.eyebrow}</Eyebrow>
          <h1 className="mt-4 max-w-3xl text-balance text-[2.05rem] font-semibold sm:mt-5 sm:text-4xl leading-[1.06] text-white sm:text-5xl lg:text-[2.9rem] xl:text-[3.6rem]">
            {hero.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:mt-6 sm:text-lg">
            {hero.subtitle}
          </p>
          <div className="mt-6 flex flex-col items-start gap-2 sm:mt-8 sm:flex-row sm:gap-3 sm:items-center sm:gap-5">
            <Button href={cta.primary.href} data-reader-path="leader-call">
              {cta.primary.label}
            </Button>
            <p className="text-sm text-white/65">{hero.ctaNote}</p>
          </div>
        </div>
        <div className="relative hidden lg:block">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/15">
            <Image
              src={hero.photo}
              alt={hero.photoAlt}
              fill
              priority
              sizes="(min-width: 1024px) 34vw, 1px"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="container-x mt-6 grid gap-4 sm:mt-10 lg:mt-8 xl:mt-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
        <nav aria-label="Start here" className="grid gap-2 sm:grid-cols-3 sm:gap-3">
          {hero.paths.map((p) => {
            const inner = (
              <>
                <span className="hidden text-xs font-semibold uppercase tracking-widest text-teal-400 sm:block">
                  {p.who}
                </span>
                <span className="flex items-start justify-between gap-2 font-semibold leading-snug text-white sm:mt-1.5">
                  {p.label}
                  <ArrowRight
                    className="mt-0.5 size-4 shrink-0 text-teal-400 transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </>
            );
            const cls =
              "group flex flex-col justify-center rounded-2xl border border-white/15 bg-white/[0.05] px-4 py-2.5 transition sm:py-3.5 hover:border-teal-400/70 hover:bg-white/[0.08]";
            return p.href.startsWith("/") ? (
              <Link key={p.id} href={p.href} className={cls} data-reader-path={p.id}>
                {inner}
              </Link>
            ) : (
              <a key={p.id} href={p.href} className={cls} data-reader-path={p.id}>
                {inner}
              </a>
            );
          })}
        </nav>
        <figure className="rounded-2xl border border-white/15 bg-white/[0.05] px-5 py-4">
          <div className="flex gap-3">
            <Quote className="mt-1 size-5 shrink-0 text-teal-400" aria-hidden />
            <div>
              <blockquote className="font-semibold leading-snug text-white">
                &ldquo;{hero.proof.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-2 text-sm leading-snug text-white/70">
                {hero.proof.name}, {hero.proof.role}, {hero.proof.org}.{" "}
                <a
                  href={hero.proof.letter}
                  className="font-semibold text-white underline underline-offset-4"
                >
                  Read the signed letter
                </a>
              </figcaption>
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
