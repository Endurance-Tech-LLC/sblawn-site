import type { Metadata } from "next";
import Image from "next/image";
import { Container, PageHeader, Placeholder } from "@/components/ui";
import { contact, media } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Media",
  description: "Photos and video of Lawn Stryper® striping systems and the lawns they create.",
};

const photos = [
  { src: media.hero, alt: "Aerial view of a freshly striped lawn", wide: true },
  { src: media.beforeAfter, alt: "A lawn before and after striping with Lawn Stryper" },
  { src: media.heroAlt, alt: "Lawn Stryper Generation 3" },
  { src: media.step1, alt: "Attaching a Lawn Stryper to a walk-behind mower" },
  { src: media.step2, alt: "Planning a striping pattern" },
  { src: media.step3, alt: "A finished striped lawn" },
];

export default function MediaPage() {
  return (
    <>
      <PageHeader eyebrow="Company" title="Photos & video">
        See what a Lawn Stryper® does to an ordinary lawn.
      </PageHeader>
      <Container className="py-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((p) => (
            <figure
              key={p.src}
              className={`group relative overflow-hidden rounded-xl bg-mist ${p.wide ? "aspect-[16/10] sm:col-span-2" : "aspect-[4/3]"}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes={p.wide ? "(min-width: 640px) 66vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/85 to-transparent p-4 pt-10 text-sm font-semibold text-white">
                {p.alt}
              </figcaption>
            </figure>
          ))}
        </div>

        <section className="mt-14 grid gap-8 rounded-2xl bg-charcoal p-8 text-white sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="font-display text-4xl font-bold uppercase">Watch it work</h2>
            <p className="mt-2 max-w-xl text-white/80">
              See a Lawn Stryper go on a mower and lay down stripes, start to finish.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={contact.social.youtube}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center rounded-lg bg-turf px-6 py-3 font-display text-lg font-bold uppercase tracking-wide text-white transition hover:bg-turf-800"
            >
              Watch on YouTube
            </a>
            <a
              href={contact.social.instagram}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center rounded-lg border-2 border-white px-6 py-3 font-display text-lg font-bold uppercase tracking-wide text-white transition hover:bg-white hover:text-charcoal"
            >
              Instagram
            </a>
          </div>
        </section>

        <Placeholder className="mt-10 max-w-3xl">
          Placeholder — press coverage, the full video library and downloadable product photos will be migrated from
          the current WordPress page in Phase 5.
        </Placeholder>
      </Container>
    </>
  );
}
