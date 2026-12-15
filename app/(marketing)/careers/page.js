import { CheckCircle2 } from "lucide-react";
import CareersClient from "@/components/careers/CareersClient";
import JsonLd from "@/components/seo/JsonLd";
import PageHero from "@/components/ui/PageHero";
import PageSection from "@/components/ui/PageSection";
import { getJobs } from "@/lib/products";
import { jobPostingJsonLd } from "@/lib/seo";

export const revalidate = 3600;

export const metadata = {
  title: "Careers — Join Airmake Ahmedabad",
  description:
    "Open roles at Airmake in Ahmedabad and Gujarat — sales, service engineering, and manufacturing.",
  alternates: { canonical: "/careers" },
};

export default async function CareersPage() {
  const jobs = await getJobs();

  return (
    <div>
      <JsonLd data={jobs.map(jobPostingJsonLd)} />
      <PageHero size="lg">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-silver">
            <span className="h-2 w-2 rounded-full bg-crimson shadow-[0_0_8px_#ef4444]" />
            Careers · Naroda, Ahmedabad
          </div>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white md:text-5xl lg:text-6xl">
            Build industrial air
            <span className="mt-1 block bg-gradient-to-r from-white via-silver to-silver/70 bg-clip-text text-transparent">
              solutions with us.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-silver md:text-lg">
            Join our engineering, field service, and sales teams in Ahmedabad and across Gujarat.
            Filter open roles and apply directly below.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 text-xs font-medium text-silver">
            {[
              `${jobs.length} Open ${jobs.length === 1 ? "Role" : "Roles"}`,
              "Engineering-First Culture",
              "Gujarat & Pan-India Impact",
            ].map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-crimson" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </PageHero>

      <PageSection tone="muted" padding="xl" className="section-surface-dots">
        <CareersClient jobs={jobs} />
      </PageSection>
    </div>
  );
}
