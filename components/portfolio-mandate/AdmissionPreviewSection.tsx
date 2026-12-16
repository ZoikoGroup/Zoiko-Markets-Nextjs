import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "./ScrollReveal";
import { Icon, type IconName } from "./icons";
import { Container, SECTION_PADDING, SectionHeading } from "./ui";
import { cn } from "@/lib/utils";
import { IMAGES } from "./data";

const CRITERIA_PAGE = "/ownership-model";

/** Each chip deep-links to its criterion on the admission-criteria page (#criterion-NN). */
const CRITERIA: { number: string; label: string; icon: IconName }[] = [
  { number: "01", label: "Strategic fit", icon: "target" },
  { number: "02", label: "Regulatory fit", icon: "scale" },
  { number: "03", label: "Economics", icon: "database" },
  { number: "04", label: "IP and data", icon: "key" },
  { number: "05", label: "Technology leverage", icon: "cpu" },
  { number: "06", label: "Synergy", icon: "network" },
  { number: "07", label: "Risk-adjusted return", icon: "trendingUp" },
  { number: "08", label: "Ownership clarity", icon: "building" },
];

export function AdmissionPreviewSection() {
  return (
    <section className={cn("bg-white", SECTION_PADDING)}>
      <Container className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <ScrollReveal className="relative mx-auto w-full max-w-[516px]">
          <div className="relative aspect-[516/628]">
            <Image
              src={`${IMAGES}/admission-preview-notes.webp`}
              alt="Two people taking notes during a working session"
              fill
              sizes="(min-width: 1024px) 516px, 90vw"
              className="object-contain"
            />
          </div>
          <Link
            href={CRITERIA_PAGE}
            className="absolute bottom-[12%] right-[2%] rounded-xl bg-brand-plum px-5 py-4 shadow-[0_18px_40px_-16px_rgba(52,36,61,0.8)] transition-transform hover:-translate-y-0.5"
          >
            <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-gold">
              Next in Ownership Model
            </span>
            <span className="mt-1.5 block text-base font-semibold text-white">Portfolio Admission Criteria</span>
          </Link>
        </ScrollReveal>

        <div>
          <SectionHeading
            eyebrow="Admission preview"
            title="What we weigh before admitting a business"
            description="A preview of the factors considered. The full criteria are published on their own page."
          />

          <ScrollReveal delay={0.1}>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {CRITERIA.map((c) => (
                <li key={c.number}>
                  <Link
                    href={`${CRITERIA_PAGE}#criterion-${c.number}`}
                    className="flex items-center gap-3 rounded-xl border border-brand-ink/15 bg-white px-5 py-4 text-[15px] font-semibold text-brand-ink transition-colors hover:border-brand-plum/40 hover:bg-surface-lavender"
                  >
                    <Icon name={c.icon} className="h-[18px] w-[18px] text-brand-plum" />
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href={CRITERIA_PAGE}
              className="group mt-8 inline-flex items-center gap-2 border-b-2 border-brand-gold pb-2 text-base font-semibold text-brand-plum"
            >
              Read Portfolio Admission Criteria
              <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <p className="mt-5 text-sm text-brand-ink/60">
              Meeting these factors is not a commitment to partner, fund or acquire. No thresholds are implied.
            </p>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
