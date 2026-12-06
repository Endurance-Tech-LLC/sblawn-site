import Link from "next/link";
import { Container, PageHeader, Placeholder } from "@/components/ui";
import { contact } from "@/lib/mock-data";

/**
 * Shared layout for policy pages (refund, terms, privacy, cookies).
 * `sections` lists what the page will cover; the wording itself is migrated
 * from the current WordPress site, never written here.
 */
export function LegalPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: string[];
}) {
  return (
    <>
      <PageHeader eyebrow="Legal" title={title}>
        {intro}
      </PageHeader>
      <Container className="grid gap-10 py-12 lg:grid-cols-[1fr_18rem]">
        <div className="prose-sb max-w-3xl text-lg">
          <Placeholder className="mb-8">
            Placeholder — the full {title.toLowerCase()} will be migrated word for word from the current WordPress
            page in Phase 5. Until then, the current site&apos;s version applies.
          </Placeholder>
          <h2 className="font-display text-2xl font-bold uppercase">What this page covers</h2>
          <ol className="mt-4 space-y-3">
            {sections.map((s, i) => (
              <li key={s} className="flex gap-4 rounded-xl border border-black/10 p-4">
                <span className="font-display text-2xl font-extrabold text-turf">{String(i + 1).padStart(2, "0")}</span>
                <span className="self-center font-semibold">{s}</span>
              </li>
            ))}
          </ol>
        </div>
        <aside className="h-fit rounded-2xl bg-charcoal p-6 text-white">
          <h2 className="font-display text-2xl font-bold uppercase">Questions?</h2>
          <p className="mt-2 text-sm text-white/75">We&apos;re happy to explain anything on this page.</p>
          <p className="mt-4 font-semibold">{contact.phone}</p>
          <p className="text-sm text-white/75">{contact.email}</p>
          <p className="mt-4 text-sm">
            <Link href="/contact/" className="font-semibold text-turf underline">
              Contact us
            </Link>
          </p>
          <nav aria-label="Policies" className="mt-6 border-t border-white/15 pt-4 text-sm text-white/75">
            <ul className="space-y-1.5">
              {[
                ["Refund policy", "/refund-policy/"],
                ["Terms & conditions", "/terms-and-conditions/"],
                ["Privacy policy", "/privacy-policy/"],
                ["Cookie policy", "/cookie-policy/"],
                ["Warranty", "/warranty/"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </Container>
    </>
  );
}
