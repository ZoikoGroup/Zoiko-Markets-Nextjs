import type { Metadata } from "next";
import {
  HeroSection,
  NoticeBanner,
  FiveLeversGridSection,
  OutcomeChainSection,
  LeversInDepthSection,
  PhotoStripSection,
  DecisionRightsSection,
  PortfolioLifecycleSection,
  SharedLeverageCatalogSection,
  EvidenceAndIntegritySection,
  TradeOffsSection,
  TalvrinIllustrationSection,
  FaqSection,
  ContinueAndPublicationSection,
} from "@/components/value-creation";

export const metadata: Metadata = {
  title: "Enterprise Value Creation | Our Approach | Zoiko Markets",
  description:
    "How Zoiko Markets seeks to build stronger markets-focused operating businesses by improving product quality, distribution, economics, defensibility and long-term strategic options.",
};

export default function ValueCreationPage() {
  return (
    <div
      data-page="value-creation"
      className="min-h-screen bg-[#F7F8F3] text-[#1F2925]"
    >
      <style>
        {
          "body:has([data-page='value-creation']) > header { border-bottom-width: 1px; border-bottom-color: #DCDED9; }"
        }
      </style>
      <HeroSection />
      <NoticeBanner />
      <FiveLeversGridSection />
      <OutcomeChainSection />
      <LeversInDepthSection />
      <PhotoStripSection />
      <DecisionRightsSection />
      <PortfolioLifecycleSection />
      <SharedLeverageCatalogSection />
      <EvidenceAndIntegritySection />
      <TradeOffsSection />
      <TalvrinIllustrationSection />
      <FaqSection />
      <ContinueAndPublicationSection />
    </div>
  );
}
