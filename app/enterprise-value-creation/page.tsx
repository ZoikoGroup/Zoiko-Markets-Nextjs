import type { Metadata } from "next";
import {
  DecisionRightsSection,
  EvFaqSection,
  EvHeroSection,
  EvidenceRecordSection,
  FiveLeversSection,
  LeversInDepthSection,
  LifecycleSection,
  OpportunityCtaSection,
  OutcomeChainSection,
  SharedLeverageCatalogSection,
  TalvrinExampleSection,
  TradeoffsSection,
} from "@/components/enterprise-value-creation";

export const metadata: Metadata = {
  title: "Enterprise Value Creation | Our Approach | Zoiko Markets",
  description:
    "Zoiko Markets aims to build stronger markets-focused operating businesses by improving product quality, distribution, economics, defensibility and long-term strategic options.",
};

export default function EnterpriseValueCreationPage() {
  return (
    <div
      data-page="enterprise-value-creation"
      className="min-h-screen bg-white text-[#1D1722]"
    >
      <style>
        {
          "body:has([data-page='enterprise-value-creation']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"
        }
      </style>
      <EvHeroSection />
      <FiveLeversSection />
      <OutcomeChainSection />
      <LeversInDepthSection />
      <DecisionRightsSection />
      <LifecycleSection />
      <SharedLeverageCatalogSection />
      <EvidenceRecordSection />
      <TradeoffsSection />
      <TalvrinExampleSection />
      <OpportunityCtaSection />
      <EvFaqSection />
    </div>
  );
}
