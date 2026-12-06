import type { Metadata } from "next";
import { Container, PageHeader, Placeholder } from "@/components/ui";
import { contact } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Blog",
  description: "Lawn striping tips, patterns and news from the Lawn Stryper® team.",
};

const topics = ["Striping patterns", "Mower setup", "Lawn care", "Product news"];

export default function BlogPage() {
  return (
    <>
      <PageHeader eyebrow="Company" title="Lawn striping blog">
        Tips, patterns and news from the Lawn Stryper® team.
      </PageHeader>
      <Container className="py-12">
        <ul className="flex flex-wrap gap-2" aria-label="Topics">
          {topics.map((t) => (
            <li key={t} className="rounded-full border border-black/15 px-4 py-1.5 text-sm font-semibold text-charcoal/70">
              {t}
            </li>
          ))}
        </ul>

        <Placeholder className="mt-8 max-w-3xl">
          Placeholder — existing blog posts will be migrated from the current WordPress site in Phase 5, keeping their
          URLs so links and search rankings carry over.
        </Placeholder>

        {/* Empty post cards show the layout posts will use. */}
        <div aria-hidden className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="overflow-hidden rounded-xl border border-black/10">
              <div className="stripes aspect-[16/10] opacity-40" />
              <div className="space-y-3 p-5">
                <div className="h-3 w-24 rounded bg-turf/40" />
                <div className="h-5 w-4/5 rounded bg-charcoal/15" />
                <div className="h-3 w-full rounded bg-charcoal/10" />
                <div className="h-3 w-2/3 rounded bg-charcoal/10" />
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-charcoal/80">
          Until then, see patterns and finished lawns on{" "}
          <a href={contact.social.instagram} target="_blank" rel="noopener" className="font-semibold text-turf-800 underline">
            Instagram
          </a>{" "}
          and{" "}
          <a href={contact.social.facebook} target="_blank" rel="noopener" className="font-semibold text-turf-800 underline">
            Facebook
          </a>
          .
        </p>
      </Container>
    </>
  );
}
