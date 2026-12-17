import type { Metadata } from "next";
import {
  HeroSection,
  StructureSection,
  StatusKeySection,
  FlagshipSection,
  BrandDirectorySection,
  FocusAreasSection,
  ApproachSection,
  LifecycleSection,
  EvaluationSection,
  WorkWithUsSection,
  TrustBoundariesSection,
  FaqSection,
  NewsletterSection,
} from "@/components/portfolio";

export const metadata: Metadata = {
  title: "Portfolio Overview | Zoiko Markets",
  description:
    "A specialist markets portfolio built around intelligence, data, workflow technology and infrastructure. Zoiko Markets builds, owns, governs and scales markets-focused businesses.",
};

export default function PortfolioPage() {
  return (
    <>
      <HeroSection />
      <StructureSection />
      <StatusKeySection />
      <FlagshipSection />
      <BrandDirectorySection />
      <FocusAreasSection />
      <ApproachSection />
      <LifecycleSection />
      <EvaluationSection />
      <TrustBoundariesSection />
      <WorkWithUsSection />
      <FaqSection />
      <NewsletterSection />
    </>
  );
}
