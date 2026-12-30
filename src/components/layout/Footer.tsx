import Image from "next/image";
import Link from "@/components/AppLink";
import { Phone, Mail, MapPin } from "lucide-react";
import { Facebook, Instagram, Linkedin } from "@/components/ui/SocialIcons";
import type { SiteContent } from "@/lib/content";

const STAFFING = [
  { label: "K-12 education staffing", href: "/k12-education-staffing" },
  { label: "Special education staffing", href: "/special-education-staffing" },
  { label: "Substitute teacher staffing", href: "/substitute-teacher-staffing" },
  { label: "Paraprofessional staffing", href: "/paraprofessional-staffing" },
  { label: "Related services staffing", href: "/related-services-staffing" },
  { label: "School nurse staffing", href: "/school-nurse-staffing" },
  { label: "School mental health staffing", href: "/school-mental-health-staffing" },
  { label: "School behavioral health staffing", href: "/school-based-behavioral-health-staffing" },
];

export function Footer({
  brand,
  contact,
  nav,
  social,
  jobBoard,
  submitResume,
}: {
  brand: SiteContent["brand"];
  contact: SiteContent["contact"];
  nav: SiteContent["nav"];
  social: SiteContent["social"];
  jobBoard: string;
  submitResume: string;
}) {
  const year = 2026;
  const socials = [
    { href: social.facebook, Icon: Facebook, label: "Facebook" },
    { href: social.instagram, Icon: Instagram, label: "Instagram" },
    { href: social.linkedin, Icon: Linkedin, label: "LinkedIn" },
  ];

  return (
    <footer className="bg-navy-950 text-white/70">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:py-20">
        {/* Brand + tagline */}
        <div className="max-w-sm">
          <Image
            src={brand.logoWhite}
            alt={brand.name}
            width={6870}
            height={2243}
            className="h-8 w-auto"
          />
          <p className="mt-5 font-display text-lg leading-snug text-white/85">
            {brand.tagline}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-white/55">
            A {brand.parent} company — a premium, mission-driven workforce
            partner for K-12 schools.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-white/55">
            FocusedEDU is a division of {brand.parent}.{" "}
            <a
              href="https://www.focused-staffing.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-white/80 transition-colors hover:text-white"
            >
              Visit Focused Staffing Group →
            </a>
          </p>
          <div className="mt-6 flex items-center gap-3">
            {socials.map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex size-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-teal-400 hover:text-white"
              >
                <Icon className="size-4" strokeWidth={1.8} />
              </a>
            ))}
          </div>
        </div>

        {/* Staffing: the national hubs */}
        <nav className="text-sm" aria-label="Staffing">
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-teal-400">
            Staffing
          </h3>
          <ul className="mt-5 space-y-3">
            {STAFFING.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="transition-colors hover:text-white">
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Explore */}
        <nav className="text-sm" aria-label="Explore">
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-teal-400">
            Explore
          </h3>
          <ul className="mt-5 space-y-3">
            {nav.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/tools" className="transition-colors hover:text-white">
                Tools for school leaders
              </Link>
            </li>
            <li>
              <Link href="/tools/vacancy-cost-per-week" className="transition-colors hover:text-white">
                What a vacancy costs each week
              </Link>
            </li>
            <li>
              <Link href="/tools/substitute-coverage-grader" className="transition-colors hover:text-white">
                Substitute coverage grader
              </Link>
            </li>
            <li>
              <Link href="/tools/substitute-teacher-request-form" className="transition-colors hover:text-white">
                Substitute request form
              </Link>
            </li>
            <li>
              <Link href="/tools/therapist-caseload-calculator" className="transition-colors hover:text-white">
                Therapist caseload calculator
              </Link>
            </li>
            <li>
              <Link href="/briefing" className="transition-colors hover:text-white">
                The Tuesday Brief
              </Link>
            </li>
            <li>
              <a
                href={jobBoard}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                Job Board
              </a>
            </li>
            <li>
              <a
                href={submitResume}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                Submit your résumé
              </a>
            </li>
            <li>
              <Link
                href="/request-staff"
                className="transition-colors hover:text-white"
              >
                Contact
              </Link>
            </li>
            <li>
              <Link href="/pilot" className="transition-colors hover:text-white">
                Start with a thirty-day pilot
              </Link>
            </li>
          </ul>
        </nav>

        {/* Contact */}
        <div className="text-sm">
          <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-teal-400">
            Get in touch
          </h3>
          <ul className="mt-5 space-y-4">
            <li>
              <a
                href={contact.phoneHref}
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <Phone className="size-4 text-teal-400" strokeWidth={1.6} />
                {contact.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <Mail className="size-4 text-teal-400" strokeWidth={1.6} />
                {contact.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin
                className="mt-0.5 size-4 shrink-0 text-teal-400"
                strokeWidth={1.6}
              />
              <span>{contact.address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-6 text-xs text-white/45 sm:flex-row">
          <p>
            © {year} {brand.parent}. All rights reserved.
          </p>
          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link
              href="/about/robert-flom"
              className="transition-colors hover:text-white/80"
            >
              Meet the founder
            </Link>
            <Link
              href="/privacy"
              className="transition-colors hover:text-white/80"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="transition-colors hover:text-white/80"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/cookies"
              className="transition-colors hover:text-white/80"
            >
              Cookie Policy
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
