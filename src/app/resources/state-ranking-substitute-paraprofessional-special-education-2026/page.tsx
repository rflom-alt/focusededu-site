import type { Metadata } from "next";
import Link from "@/components/AppLink";
import { ArrowRight, Download } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { JsonLd } from "@/components/seo/JsonLd";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { CopyChip } from "@/components/sections/CiteReport";
import { CtaBand } from "@/components/sections/CtaBand";
import { edu } from "@/lib/content";
import {
  INDICATORS,
  RANKING,
  RANKING_CSV,
  RANKING_PATH,
  RANKING_PUBLISHED,
  RANKING_TITLE,
  RANKING_URL,
  SOURCES,
  indicatorRank,
  median,
  type IndicatorKey,
} from "@/lib/support-staff-ranking";

export const metadata: Metadata = {
  alternates: { canonical: RANKING_PATH },
  title: { absolute: "Where Schools Struggle Most to Fill Subs, Paras and Special Ed (2026 State Ranking)" },
  description:
    "Indiana, DC, Delaware, Oklahoma and Texas top our 2026 ranking of 50 states and DC on pressure to fill substitute, para and special education roles.",
  openGraph: {
    title: RANKING_TITLE,
    description:
      "A 50-state + DC ranking built from IDEA Section 618, NCES and BLS data: six indicators, published weights, every input in a CSV.",
    type: "article",
  },
};

const CITATION = `FocusedEDU (Focused Staffing Group). "${RANKING_TITLE}." Published December 10, 2026. ${RANKING_URL}`;
const n = RANKING.length;
const top = RANKING.slice(0, 10);
const row = (s: string) => RANKING.find((r) => r.state === s)!;
const fmtI = (k: IndicatorKey, v: number | null) => (v == null ? "n/a" : INDICATORS.find((i) => i.key === k)!.fmt(v));
const usd = (v: number | null) => (v == null ? "n/a" : `$${v.toLocaleString("en-US")}`);
const ord = (k: number) => {
  const s = ["th", "st", "nd", "rd"];
  const v = k % 100;
  return k + (s[(v - 20) % 10] || s[v] || s[0]);
};
const v = (state: string, k: IndicatorKey) => fmtI(k, row(state)[k]);
/** "3rd highest of 51" style position; for pay ratios, "lowest" is the pressure end. */
const pos = (state: string, k: IndicatorKey) => {
  const i = INDICATORS.find((x) => x.key === k)!;
  const r = indicatorRank(state, k)!;
  const end = i.dir === 1 ? "highest" : "lowest";
  return r === 1 ? `the ${end} of ${countOf(k)}` : `${ord(r)} ${end} of ${countOf(k)}`;
};
const countOf = (k: IndicatorKey) => RANKING.filter((r) => r[k] != null).length;

/** Plain-words notes on the top ten; every number and position is read from the data. */
const NOTES: Record<string, string> = {
  Indiana: `Indiana reports ${v("Indiana", "i2")} students with IEPs for every full-time special education teacher (${pos("Indiana", "i2")}; the median state is ${median("i2").toFixed(1)}), and ${v("Indiana", "i3")} of its special education teacher FTE is not fully certified (${pos("Indiana", "i3")}).`,
  "District of Columbia": `Pay for these roles is low next to other DC jobs: the teaching assistant median is ${v("District of Columbia", "i6")} of the all-jobs median (${pos("District of Columbia", "i6")}) and the substitute median ${v("District of Columbia", "i5")} (${pos("District of Columbia", "i5")}). DC's all-jobs median, ${usd(row("District of Columbia").allWage)}, is the highest in this data. ${v("District of Columbia", "i3")} of special education teacher FTE is not fully certified (${pos("District of Columbia", "i3")}). DC has ${v("District of Columbia", "i2")} students with IEPs per special education teacher, the ${ord(countOf("i2") - indicatorRank("District of Columbia", "i2")! + 1)} lowest of ${countOf("i2")}, which keeps it below Indiana.`,
  Delaware: `Delaware is high on three special education measures at once: ${v("Delaware", "i3")} of special education teacher FTE is not fully certified (${pos("Delaware", "i3")}), ${v("Delaware", "i1")} of students have IEPs (${pos("Delaware", "i1")}), and there are ${v("Delaware", "i2")} students with IEPs per special education teacher (${pos("Delaware", "i2")}).`,
  Oklahoma: `Oklahoma's substitute median, ${usd(row("Oklahoma").subWage)}, is ${v("Oklahoma", "i5")} of the state's all-jobs median of ${usd(row("Oklahoma").allWage)} (${pos("Oklahoma", "i5")}). It also has ${v("Oklahoma", "i2")} students with IEPs per special education teacher (${pos("Oklahoma", "i2")}).`,
  Texas: `${v("Texas", "i3")} of Texas special education teacher FTE is not fully certified (${pos("Texas", "i3")}). The teaching assistant median is ${v("Texas", "i6")} of the all-jobs median (${pos("Texas", "i6")}), and there are ${v("Texas", "i2")} students with IEPs per special education teacher (${pos("Texas", "i2")}).`,
  Massachusetts: `Massachusetts serves ${v("Massachusetts", "i1")} of its students under IDEA (${pos("Massachusetts", "i1")}) with ${v("Massachusetts", "i2")} students with IEPs per special education teacher (${pos("Massachusetts", "i2")}). Substitute and teaching assistant medians are ${v("Massachusetts", "i5")} and ${v("Massachusetts", "i6")} of the state's all-jobs median.`,
  Louisiana: `${v("Louisiana", "i3")} of Louisiana special education teacher FTE is not fully certified (${pos("Louisiana", "i3")}). The substitute median is ${v("Louisiana", "i5")} of the all-jobs median (${pos("Louisiana", "i5")}) and the teaching assistant median ${v("Louisiana", "i6")} (${pos("Louisiana", "i6")}). Its share of students with IEPs, ${v("Louisiana", "i1")}, is the ${ord(countOf("i1") - indicatorRank("Louisiana", "i1")! + 1)} lowest of ${countOf("i1")}, which holds its score down.`,
  Arkansas: `Arkansas has ${v("Arkansas", "i4")} students with IEPs for every full-time special education paraprofessional (${pos("Arkansas", "i4")}), and ${v("Arkansas", "i3")} of its special education teacher FTE is not fully certified (${pos("Arkansas", "i3")}).`,
  "South Dakota": `South Dakota's place comes from pay: the substitute median is ${v("South Dakota", "i5")} of the state's all-jobs median (${pos("South Dakota", "i5")}) and the teaching assistant median ${v("South Dakota", "i6")} (${pos("South Dakota", "i6")}).`,
  Ohio: `Ohio reports ${v("Ohio", "i4")} students with IEPs per full-time special education paraprofessional (${pos("Ohio", "i4")}; it reported ${Math.round(row("Ohio").paras).toLocaleString("en-US")} special education paraprofessional FTE). The method caps any one indicator at 3 standard deviations, which limits how much this figure counts, but it is still the main reason Ohio ranks in the top ten.`,
};

const DATASET_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Dataset",
  name: "FocusedEDU 2026 state ranking: pressure to fill substitute, paraprofessional and special education roles",
  description:
    "Scores and every input for all 50 states and the District of Columbia on six indicators: students with IEPs as a share of enrollment, students with IEPs per special education teacher, share of special education teachers not fully certified, students with IEPs per special education paraprofessional, and substitute and teaching assistant median pay relative to each state's all-occupations median. Built from IDEA Section 618 (2023-24), NCES Digest Table 203.20 (fall 2023) and BLS OEWS (May 2025).",
  url: RANKING_URL,
  datePublished: RANKING_PUBLISHED,
  dateModified: RANKING_PUBLISHED,
  isAccessibleForFree: true,
  // The reuse terms are stated in the "Download and cite" section.
  license: RANKING_URL + "#cite",
  inLanguage: "en-US",
  creator: { "@type": "Organization", name: "FocusedEDU", legalName: "Focused Staffing Group", url: "https://www.focusedu-staffing.com" },
  spatialCoverage: { "@type": "Place", name: "United States (50 states and the District of Columbia)" },
  temporalCoverage: "2023/2025",
  variableMeasured: INDICATORS.map((i) => i.name).concat(["Composite score (0 to 100)"]),
  isBasedOn: SOURCES.flatMap((s) => [s.url, ...("url2" in s && s.url2 ? [s.url2] : [])]),
  distribution: [
    {
      "@type": "DataDownload",
      encodingFormat: "text/csv",
      contentUrl: "https://www.focusedu-staffing.com" + RANKING_CSV,
    },
  ],
};

const ARTICLE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: RANKING_TITLE,
  description: metadata.description,
  url: RANKING_URL,
  mainEntityOfPage: RANKING_URL,
  image: RANKING_URL + "/opengraph-image",
  datePublished: RANKING_PUBLISHED,
  dateModified: RANKING_PUBLISHED,
  inLanguage: "en-US",
  author: { "@type": "Organization", name: "FocusedEDU", url: "https://www.focusedu-staffing.com" },
  publisher: { "@type": "Organization", name: "FocusedEDU", legalName: "Focused Staffing Group", url: "https://www.focusedu-staffing.com" },
  about: ["Substitute teacher shortage", "Paraprofessional shortage", "Special education teacher shortage", "K-12 staffing by state"],
};

const H2 = "scroll-mt-24 text-2xl font-semibold text-navy-950 sm:text-3xl";

export default function StateRankingPage() {
  const [a, b, c, d, e] = top.map((r) => (r.state === "District of Columbia" ? "Washington, DC" : r.state));
  return (
    <>
      <BreadcrumbJsonLd trail={[["Resources", "/resources"], ["2026 state ranking: substitutes, paras and special education", RANKING_PATH]]} />
      <JsonLd data={DATASET_SCHEMA} />
      <JsonLd data={ARTICLE_SCHEMA} />

      <section className="relative overflow-hidden bg-navy-950 pt-36 pb-16 lg:pt-44 lg:pb-20">
        <div className="container-x relative z-10 max-w-4xl">
          <Eyebrow tone="light">2026 state ranking · original data</Eyebrow>
          <h1 className="mt-6 text-balance text-3xl font-semibold leading-[1.1] text-white sm:text-4xl lg:text-5xl">
            {RANKING_TITLE}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/80">
            <strong className="text-white">
              {a}, {b}, {c}, {d} and {e}
            </strong>{" "}
            face the most pressure filling the roles schools struggle to cover day to day: substitute teachers,
            paraprofessionals and special education staff. We scored all 50 states and DC on six measures from federal
            data (special education caseloads, uncertified special education teachers, special education
            paraprofessional coverage, and how substitute and aide pay compares with other local jobs). The method,
            weights and every input are below, and you can download them.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#ranking"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-teal-500 px-6 font-semibold text-navy-950 transition hover:bg-teal-400"
            >
              See all {n}
              <ArrowRight className="size-4" aria-hidden />
            </a>
            <a
              href={RANKING_CSV}
              download
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 px-6 font-semibold text-white transition hover:bg-white/10"
            >
              <Download className="size-4" aria-hidden />
              Download the CSV
            </a>
          </div>
          <p className="mt-6 text-sm text-white/55">Published December 10, 2026 · FocusedEDU research</p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="container-x mx-auto max-w-4xl space-y-14 text-lg leading-relaxed text-slate-ink">
          <div>
            <h2 id="top-10" className={H2}>
              The ten states under the most pressure
            </h2>
            <ol className="mt-8 space-y-6">
              {top.map((r) => (
                <li key={r.state} id={`state-${r.state.toLowerCase().replace(/[^a-z]+/g, "-")}`} className="scroll-mt-24 rounded-2xl border border-cloud bg-mist p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xl font-semibold text-navy-950">
                      {r.rank}. {r.state}
                    </h3>
                    <span className="font-display text-2xl font-bold text-teal-600">{r.score.toFixed(1)}</span>
                  </div>
                  <p className="mt-3 text-base">{NOTES[r.state]}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-base">
              Lowest pressure in this data: {RANKING.slice(-3).reverse().map((r) => `${r.state} (${r.score.toFixed(1)})`).join(", ")}.
            </p>
          </div>

          <div>
            <h2 id="ranking" className={H2}>
              Full ranking: all 50 states and DC
            </h2>
            <p className="mt-4 text-base">
              Score 100 = the most pressure in this data, 0 = the least. It is a relative score: it compares states
              with each other, not with an outside standard. Columns 3 to 8 are the six indicators; a dash means the
              source publishes no figure.
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-cloud">
              <table className="w-full min-w-[820px] border-collapse text-sm">
                <caption className="sr-only">Ranking of 50 states and DC by pressure to fill substitute, paraprofessional and special education roles, 2026</caption>
                <thead className="bg-mist text-left text-navy-950">
                  <tr>
                    <th scope="col" className="p-3">Rank</th>
                    <th scope="col" className="p-3">State</th>
                    <th scope="col" className="p-3">Score</th>
                    {INDICATORS.map((i) => (
                      <th key={i.key} scope="col" className="p-3">
                        {i.short}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {RANKING.map((r) => (
                    <tr key={r.state} className="border-t border-cloud">
                      <td className="p-3 tabular-nums text-navy-950">{r.rank}</td>
                      <th scope="row" className="p-3 text-left font-medium text-navy-950">
                        {r.state}
                        {r.year !== "2023-24" ? "*" : ""}
                        {r.i5 == null ? "†" : ""}
                      </th>
                      <td className="p-3 font-semibold tabular-nums text-navy-950">{r.score.toFixed(1)}</td>
                      {INDICATORS.map((i) => (
                        <td key={i.key} className="p-3 tabular-nums">
                          {r[i.key] == null ? "–" : i.fmt(r[i.key] as number)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm">
              * New Mexico&apos;s 2023-24 special education figures are suppressed or not available in the federal
              files, so its special education indicators use its 2022-23 figures (personnel 2022-23, child count
              and enrollment fall 2022). † BLS publishes no substitute teacher estimate for Colorado; Colorado is
              scored on the other five indicators.
            </p>
          </div>

          <div>
            <h2 id="method" className={H2}>
              Method in full
            </h2>
            <p className="mt-4">
              We picked measures that speak to the three roles FocusedEDU fills and that federal sources publish for
              every state in one consistent file. Each indicator is turned into a z-score across the states (its
              distance from the average in standard deviations), flipped where a lower number means more pressure,
              and capped at ±3 so one unusual figure cannot swamp the rest. The weighted average of the six z-scores
              is the composite; the composite is then rescaled so the top state scores 100 and the bottom state 0.
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-cloud">
              <table className="w-full min-w-[760px] border-collapse text-sm">
                <thead className="bg-mist text-left text-navy-950">
                  <tr>
                    <th scope="col" className="p-3">Indicator</th>
                    <th scope="col" className="p-3">Weight</th>
                    <th scope="col" className="p-3">More pressure when</th>
                    <th scope="col" className="p-3">Formula and source</th>
                    <th scope="col" className="p-3">Median</th>
                  </tr>
                </thead>
                <tbody>
                  {INDICATORS.map((i) => (
                    <tr key={i.key} className="border-t border-cloud align-top">
                      <th scope="row" className="p-3 text-left font-medium text-navy-950">
                        {i.name}
                        <span className="mt-1 block text-xs font-normal text-slate-ink">{i.why}</span>
                      </th>
                      <td className="p-3 tabular-nums">{i.weight}%</td>
                      <td className="p-3">{i.dir === 1 ? "higher" : "lower"}</td>
                      <td className="p-3">
                        {i.formula}
                        <span className="mt-1 block text-xs">{i.source}</span>
                      </td>
                      <td className="p-3 tabular-nums">{i.fmt(median(i.key))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 rounded-2xl border border-cloud bg-mist p-6 font-mono text-sm leading-relaxed text-navy-950">
              <p>z<sub>k</sub> = clamp( d<sub>k</sub> × (x<sub>k</sub> − mean<sub>k</sub>) ÷ sd<sub>k</sub>, −3, +3 )</p>
              <p className="mt-2">composite = Σ w<sub>k</sub> × z<sub>k</sub> ÷ Σ w<sub>k</sub> (over the indicators a state has)</p>
              <p className="mt-2">score = 100 × (composite − min composite) ÷ (max composite − min composite)</p>
              <p className="mt-3 font-sans text-xs text-slate-ink">
                d = +1 if a higher value means more pressure, −1 if lower; mean and sd (population standard deviation)
                are taken across the states that have a value; w = the weights above (15, 20, 20, 15, 15, 15).
              </p>
            </div>
            <ul className="mt-6 list-disc space-y-3 pl-6 text-base">
              <li>
                <strong className="text-navy-950">Students with IEPs</strong> = children ages 3 to 5 served under IDEA
                Part B plus students ages 5 (in school) to 21, all disabilities, from the federal child count. Ages 3 to
                21 match the personnel file, which counts early childhood and school-age special education staff
                together.
              </li>
              <li>
                <strong className="text-navy-950">Staff counts</strong> are full-time equivalents from the rows
                &quot;Total Special Education Teachers&quot; and &quot;Total Special Education Paraprofessionals&quot; of
                the IDEA Part B Personnel file. &quot;Not fully certified&quot; is the federal column for teachers who
                do not hold full state certification as a special education teacher.
              </li>
              <li>
                <strong className="text-navy-950">Pay</strong> is the BLS annual median wage. Comparing it with the
                same state&apos;s median for all jobs takes out differences in local wage levels, so the measure is
                a rough guide to how the job compares with other work nearby.
              </li>
              <li>
                <strong className="text-navy-950">Checked twice.</strong> A second, independent analyst downloaded
                every source again from the links below, wrote separate code from this written method and recomputed
                every score. All {n} ranks matched; the largest score difference was under 0.0001 (rounding), and every
                input matched.
              </li>
            </ul>
          </div>

          <div>
            <h2 id="sources" className={H2}>
              Sources
            </h2>
            <ol className="mt-4 list-decimal space-y-4 pl-6 text-base">
              {SOURCES.map((s) => (
                <li key={s.name}>
                  <span className="text-navy-950">{s.name}.</span> {s.publisher}.{" "}
                  <a href={s.url} className="break-all text-teal-700 underline underline-offset-2" rel="nofollow">
                    {s.url}
                  </a>
                  {"url2" in s && s.url2 ? (
                    <>
                      {" "}
                      ·{" "}
                      <a href={s.url2} className="break-all text-teal-700 underline underline-offset-2" rel="nofollow">
                        {s.url2}
                      </a>
                    </>
                  ) : null}
                </li>
              ))}
            </ol>
            <p className="mt-4 text-base">
              Left out: the U.S. Department of Education&apos;s Teacher Shortage Areas listing (tsa.ed.gov). It has no
              bulk download we could fetch, and each state chooses how it identifies its shortage areas, so the
              listing does not compare cleanly across states.
              We also found no federal file that counts substitute teachers by state on one basis, so substitute
              pressure is measured through pay.
            </p>
          </div>

          <div>
            <h2 id="limitations" className={H2}>
              Limitations
            </h2>
            <ul className="mt-4 list-disc space-y-3 pl-6 text-base">
              <li>
                States report staff and certification under their own definitions. Florida, Iowa, New Hampshire, New
                Jersey and North Dakota report no special education teachers as not fully certified, and a few staff
                counts (Ohio&apos;s special education paraprofessionals, Indiana&apos;s special education teachers)
                are far from other states. We use the figures as published and cap extreme values rather than
                correct them.
              </li>
              <li>
                The years differ by source: special education data are for 2023-24 (the latest year with a federal
                personnel file), enrollment for fall 2023, and pay for May 2025.
              </li>
              <li>
                BLS counts teaching assistants as a whole occupation; it does not split out special education
                paraprofessionals or 1:1 aides. Its substitute figures cover short-term substitutes only.
              </li>
              <li>
                This is a state-level view. Pressure varies a great deal between districts inside a state, and a
                ranking of states cannot show that.
              </li>
              <li>
                A higher score means more pressure on these measures, not a judgment of any state&apos;s schools or
                staff.
              </li>
            </ul>
          </div>

          <div>
            <h2 id="cite" className={H2}>
              Download and cite
            </h2>
            <p className="mt-4">
              The CSV has every input (enrollment, students with IEPs, special education teacher and paraprofessional
              FTE, not-fully-certified FTE, the three BLS medians), each indicator, each capped z-score, the composite
              and the score, for all {n}. Free to use with credit to FocusedEDU and a link to this page.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={RANKING_CSV}
                download
                className="inline-flex h-11 items-center gap-2 rounded-full bg-navy-950 px-6 font-semibold text-white transition hover:bg-navy-900"
              >
                <Download className="size-4" aria-hidden />
                Download the CSV
              </a>
              <CopyChip text={CITATION} label="Copy citation" />
            </div>
            <p className="mt-4 rounded-xl border border-cloud bg-mist p-4 text-sm">
              <strong className="font-semibold text-navy-950">Cite this as:</strong> {CITATION}
            </p>
          </div>

          <div>
            <h2 id="for-schools" className={H2}>
              If you are short on subs, paras or special education staff
            </h2>
            <p className="mt-4">
              FocusedEDU recruits, screens and places substitute teachers, paraprofessionals and 1:1 aides, and
              special education teachers for schools and districts. See{" "}
              <Link href="/substitute-teacher-staffing" className="text-teal-700 underline underline-offset-2">
                substitute teacher staffing
              </Link>
              ,{" "}
              <Link href="/paraprofessional-staffing" className="text-teal-700 underline underline-offset-2">
                paraprofessional staffing
              </Link>{" "}
              and{" "}
              <Link href="/special-education-staffing" className="text-teal-700 underline underline-offset-2">
                special education staffing
              </Link>
              , or{" "}
              <Link href="/compare" className="text-teal-700 underline underline-offset-2">
                how we compare with the larger agencies
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        title="Short on coverage this semester?"
        body="Tell us the roles that are open. We recruit, screen and set up interviews, and you make the call."
        primary={edu.cta.primary}
        secondary={{ label: "Send a staffing request", href: "/request-staff" }}
        note="30 minutes. Bring your open roles."
      />
    </>
  );
}
