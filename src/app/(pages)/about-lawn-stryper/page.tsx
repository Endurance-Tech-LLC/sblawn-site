import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink, Container, PageHeader, Placeholder } from "@/components/ui";
import { media } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "S&B History",
  description: "S&B Lawn Systems, Inc. makes Lawn Stryper® striping systems for walk-behind mowers.",
};

const facts = [
  { big: "15 min", small: "to install" },
  { big: "40+", small: "mower brands fit" },
  { big: "Gen 3", small: "our newest striping system" },
  { big: "1–2 day", small: "UPS shipping" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="Company" title="The S&B story">
        Pro-level stripes for every homeowner with a walk-behind mower.
      </PageHeader>

      <Container className="grid items-center gap-10 py-12 lg:grid-cols-2">
        <div className="prose-sb text-lg">
          <p>
            S&amp;B Lawn Systems, Inc. designs and builds the <strong>Lawn Stryper®</strong>, a striping system that
            clamps onto most 20&quot;–30&quot; walk-behind mowers so you can mow and stripe in one pass.
          </p>
          <p>
            Every system ships with brackets for more than 40 mower brands, gas and battery alike.
          </p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
          <Image src={media.hero} alt="Aerial view of a freshly striped lawn" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </Container>

      <section className="bg-mist py-12">
        <Container>
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {facts.map((f) => (
              <li key={f.big} className="rounded-2xl bg-white px-5 py-4 shadow-sm ring-1 ring-black/5">
                <p className="font-display text-3xl font-extrabold uppercase text-turf-800 sm:text-4xl">{f.big}</p>
                <p className="text-sm font-semibold uppercase tracking-wide text-charcoal/70">{f.small}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Container className="py-12">
        <h2 className="font-display text-4xl font-bold uppercase">Our history</h2>
        <Placeholder className="mt-6 max-w-3xl">
          Placeholder — the company history (how S&amp;B started, key milestones and each Lawn Stryper generation) will
          be migrated from the current WordPress page in Phase 5.
        </Placeholder>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/product-category/striping-systems/">Shop striping systems</ButtonLink>
          <ButtonLink href="/contact/" variant="light">
            Talk to us
          </ButtonLink>
        </div>
      </Container>
    </>
  );
}
