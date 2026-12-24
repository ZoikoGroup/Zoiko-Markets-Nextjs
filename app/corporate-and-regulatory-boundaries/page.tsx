import type { Metadata } from "next";
import {
  ActivityMatrixSection,
  AreNotSection,
  ClaimsSection,
  FaqSection,
  HeroSection,
  HierarchySection,
  JurisdictionSection,
  LedgerSection,
  MandateSection,
  OperatingResponsibilitySection,
  RegistersSection,
  RelatedPagesSection,
  RoutesNoticeSection,
  TalvrinSection,
} from "@/components/corporate-and-regulatory-boundaries";

export const metadata: Metadata = {
  title: "Corporate & Regulatory Boundaries | Governance | Zoiko Markets",
  description:
    "Explore how Zoiko Markets Inc. operates as a specialist markets holding company within Zoiko Financial Group Inc., distinct from regulated operating entities and customer contracts.",
};

export default function CorporateAndRegulatoryBoundariesPage() {
  return (
    <div
      data-page="corporate-and-regulatory-boundaries"
      className="min-h-screen bg-white text-[#1D1722]"
    >
      <style>
        {
          "body:has([data-page='corporate-and-regulatory-boundaries']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"
        }
      </style>
      <main className="flex flex-col items-stretch gap-[72px]">
        <HeroSection />
        <HierarchySection />
        <AreNotSection />
        <MandateSection />
        <ActivityMatrixSection />
        <OperatingResponsibilitySection />
        <TalvrinSection />
        <JurisdictionSection />
        <ClaimsSection />
        <RegistersSection />
        <RoutesNoticeSection />
        <FaqSection />
        <RelatedPagesSection />
        <LedgerSection />
      </main>
    </div>
  );
}
