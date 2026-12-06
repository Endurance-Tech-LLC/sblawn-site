import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink, Container, PageHeader, Placeholder } from "@/components/ui";
import { contact, media } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "What Lawn Stryper® owners say about striping their own lawns.",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHeader eyebrow="Company" title="What customers say">
        Real lawns, striped by real Lawn Stryper® owners.
      </PageHeader>
      <Container className="grid gap-10 py-12 lg:grid-cols-[1fr_24rem]">
        <div>
          <Placeholder>
            Placeholder — customer reviews will be migrated from the current WordPress page in Phase 5. Only real,
            attributed reviews will be published here.
          </Placeholder>

          {/* Empty quote cards show the layout reviews will use. */}
          <div aria-hidden className="mt-8 grid gap-5 sm:grid-cols-2">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="rounded-xl border border-black/10 p-6">
                <p className="font-display text-5xl leading-none text-turf">“</p>
                <div className="mt-2 space-y-2">
                  <div className="h-3 w-full rounded bg-charcoal/10" />
                  <div className="h-3 w-11/12 rounded bg-charcoal/10" />
                  <div className="h-3 w-3/5 rounded bg-charcoal/10" />
                </div>
                <div className="mt-5 h-4 w-28 rounded bg-charcoal/15" />
              </div>
            ))}
          </div>
        </div>

        <aside className="h-fit overflow-hidden rounded-2xl bg-charcoal text-white">
          <div className="relative aspect-[4/3]">
            <Image src={media.beforeAfter} alt="A lawn before and after striping with Lawn Stryper" fill sizes="(min-width: 1024px) 24rem, 100vw" className="object-cover" />
          </div>
          <div className="p-6">
            <h2 className="font-display text-2xl font-bold uppercase">Show off your stripes</h2>
            <p className="mt-2 text-sm text-white/75">
              Send us a photo of your lawn, or tag us on{" "}
              <a href={contact.social.instagram} target="_blank" rel="noopener" className="font-semibold text-turf underline">
                Instagram
              </a>
              . We may feature it here.
            </p>
            <div className="mt-5">
              <ButtonLink href="/contact/">Share your lawn</ButtonLink>
            </div>
          </div>
        </aside>
      </Container>
    </>
  );
}
