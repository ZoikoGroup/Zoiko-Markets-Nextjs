import { ScrollReveal } from "./ScrollReveal";
import { Container, SECTION_PADDING, SectionHeading } from "./ui";
import { cn } from "@/lib/utils";
import type { StatusName } from "./data";
import { StatusPill } from "./StatusPill";

const STATUSES: { status: StatusName; description: string }[] = [
  { status: "Strategic category", description: "A mandate area we may build or acquire in." },
  { status: "Approved initiative", description: "An idea approved for exploration." },
  { status: "Under development", description: "Actively being built; not available." },
  { status: "Live, verified", description: "Operating, with registry evidence." },
  { status: "Paused", description: "Temporarily on hold." },
  { status: "Withdrawn", description: "No longer pursued." },
];

const ROWS: { item: string; strong?: boolean; type: string; status: StatusName; note?: string }[] = [
  {
    item: "Six mandate areas (01–06)",
    type: "Strategic categories",
    status: "Strategic category",
    note: "No separately approved operating-company profile to display.",
  },
  {
    item: "Talvrin",
    strong: true,
    type: "Flagship brand · trading name of Zoiko Markets",
    status: "Concept: being built",
  },
];

export function CategoryStatusSection() {
  return (
    <section className={cn("bg-surface-warm", SECTION_PADDING)}>
      <Container>
        <SectionHeading
          centered
          eyebrow="Mandate vs operating companies"
          title="A category is not a company"
          description="Every item on our portfolio pages carries one of these statuses. We don't publish counts or company tiles until they're verified."
        />

        <ScrollReveal delay={0.1}>
          <ul className="mt-14 grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {STATUSES.map((s) => (
              <li key={s.status} className="rounded-xl border border-brand-ink/10 bg-white p-4">
                <StatusPill status={s.status} />
                <p className="mt-3 text-sm leading-relaxed text-brand-ink/70">{s.description}</p>
              </li>
            ))}
          </ul>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-brand-ink/10 bg-white">
            <table className="w-full min-w-[640px] text-left">
              <caption className="sr-only">Current status of portfolio items</caption>
              <thead className="bg-brand-plum text-xs font-semibold uppercase tracking-[0.14em] text-white">
                <tr>
                  <th scope="col" className="px-6 py-5">Item</th>
                  <th scope="col" className="px-6 py-5">Type</th>
                  <th scope="col" className="px-6 py-5">Current status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-ink/10 text-[15px] text-brand-ink">
                {ROWS.map((r) => (
                  <tr key={r.item}>
                    <th scope="row" className={cn("px-6 py-6 align-middle", r.strong ? "font-semibold" : "font-normal")}>
                      {r.item}
                    </th>
                    <td className="px-6 py-6 align-middle">{r.type}</td>
                    <td className="px-6 py-6 align-middle">
                      <StatusPill status={r.status} />
                      {r.note ? <p className="mt-2 text-sm text-brand-ink/60">{r.note}</p> : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
