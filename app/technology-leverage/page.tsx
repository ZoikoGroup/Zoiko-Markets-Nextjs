import type { Metadata } from "next";
import {
  AdoptionPathSection,
  CapabilitiesGridSection,
  CapabilityExplorerSection,
  CenterVsLocalSection,
  ChooseYourLensSection,
  MechanicsSection,
  PublishingLedgerSection,
  RelatedDestinationsSection,
  RiskRollbackSection,
  TlCtaSection,
  TlFaqSection,
  TlHeroSection,
  TlTalvrinSection,
  ValueEvidenceSection,
} from "@/components/technology-leverage";

export const metadata: Metadata = {
  title: "Technology Leverage | Our Approach | Zoiko Markets",
  description:
    "Shared technology can help specialist market businesses move with more focus—when reuse creates measurable value and the right controls are in place.",
};

export default function TechnologyLeveragePage() {
  return (
    <div
      data-page="technology-leverage"
      className="min-h-screen bg-white text-[#1D1722]"
    >
      <style>
        {
          "body:has([data-page='technology-leverage']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"
        }
      </style>
      <TlHeroSection />
      <ChooseYourLensSection />
      <CapabilitiesGridSection />
      <MechanicsSection />
      <CenterVsLocalSection />
      <CapabilityExplorerSection />
      <AdoptionPathSection />
      <ValueEvidenceSection />
      <RiskRollbackSection />
      <TlTalvrinSection />
      <TlCtaSection />
      <TlFaqSection />
      <RelatedDestinationsSection />
      <PublishingLedgerSection />
    </div>
  );
}
