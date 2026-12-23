import Link from "@/components/AppLink";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { edu } from "@/lib/content";
import { getOpenSchoolJobs, groupByState, type Job } from "../jobs-feed";

/**
 * A closed job. Search results keep pointing at a role for weeks after it is filled, so
 * the page still answers 404 (Google drops it) and shows the reader the roles open now,
 * each one step from its application.
 */
export default async function JobClosed() {
  let jobs: Job[] = [];
  try {
    jobs = await getOpenSchoolJobs();
  } catch {
    // The board did not answer: the buttons below still lead to it.
  }
  const states = groupByState(jobs);

  return (
    <>
      <PageHero
        eyebrow="K-12 school jobs"
        title="This job is closed."
        subtitle={
          jobs.length
            ? "The school jobs open right now are below. Select Apply to go straight to an application."
            : "See the jobs open right now on our job board, or send us your résumé."
        }
      >
        <Button href={jobs.length ? "#open-now" : edu.jobBoard} variant="primary" size="lg">
          See open school jobs
        </Button>
        <Button
          href={edu.submitResume}
          variant="ghost"
          size="lg"
          className="border border-white/25 hover:bg-white/5"
        >
          Send us your résumé
        </Button>
      </PageHero>

      {jobs.length > 0 && (
        <section id="open-now" className="scroll-mt-28 bg-mist py-16 lg:py-20">
          <div className="container-x">
            <div className="mx-auto max-w-3xl">
              <h2 className="font-display text-3xl font-semibold text-navy-950">
                School jobs open now
              </h2>
              {states.map((s) => (
                <div key={s.id} className="mt-10">
                  <h3 className="text-lg font-semibold text-navy-950">{s.name}</h3>
                  <ul className="mt-3 divide-y divide-cloud rounded-2xl border border-cloud bg-white">
                    {s.jobs.map((j) => (
                      <li key={j.slug} className="flex items-center justify-between gap-4 p-5">
                        <div className="min-w-0">
                          <Link
                            href={`/jobs/${j.slug}`}
                            className="font-semibold text-navy-950 transition hover:text-teal-700"
                          >
                            {j.title}
                          </Link>
                          <p className="mt-1 text-sm text-slate-ink">
                            {[j.city, j.pay?.label].filter(Boolean).join(" · ")}
                          </p>
                        </div>
                        <Button href={j.applyUrl} size="md" className="shrink-0">
                          Apply
                        </Button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
