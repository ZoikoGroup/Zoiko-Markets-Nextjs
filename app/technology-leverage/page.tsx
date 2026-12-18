import type { Metadata } from "next";
import {
  HeroSection,
  DirectAnswerSection,
  ClaimKeySection,
  CapabilitiesGridSection,
  MechanicsSection,
  DecisionRightsSection,
  PhotoStripSection,
  DeepDivesSection,
  AdoptionGatesSection,
  HypothesesSection,
  RiskSection,
  TalvrinSection,
  FaqSection,
  ContinueAndPublicationSection,
  PHOTO_STRIP_1,
  PHOTO_STRIP_2,
} from "@/components/technology-leverage";

export const metadata: Metadata = {
  title: "Technology Leverage | Our Approach | Zoiko Markets",
  description:
    "How Zoiko Markets selectively evaluates and reuses shared group capabilities across cloud, AI, cybersecurity, identity, developer infrastructure and enterprise software.",
};

export default function TechnologyLeveragePage() {
  return (
    <div
      data-page="technology-leverage"
      className="min-h-screen bg-[#F7F8F3] text-[#1F2925]"
    >
      <style>
        {
          "body:has([data-page='technology-leverage']) > header { border-bottom-width: 1px; border-bottom-color: #DCDED9; }"
        }
      </style>
      <HeroSection />
      <DirectAnswerSection />
      <ClaimKeySection />
      <CapabilitiesGridSection />
      <MechanicsSection />
      <DecisionRightsSection />
      <PhotoStripSection panels={PHOTO_STRIP_1} />
      <DeepDivesSection />
      <AdoptionGatesSection />
      <HypothesesSection />
      <RiskSection />
      <TalvrinSection />
      <PhotoStripSection panels={PHOTO_STRIP_2} />
      <FaqSection />
      <ContinueAndPublicationSection />
    </div>
  );
}
