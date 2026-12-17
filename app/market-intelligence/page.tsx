import type { Metadata } from "next";
import {
  ConversionAndFooterBands,
  HeroSection,
  OverviewSections,
  ProvenanceAndMonitoringSection,
  WorkflowsAndGovernanceSection,
} from "@/components/market-intelligence";

export const metadata: Metadata = {
  title: "Market Intelligence | Focus Areas | Zoiko Markets",
  description:
    "Market intelligence brings market information, source evidence and research context into a more traceable process within the Zoiko Markets mandate.",
};

export default function MarketIntelligencePage() {
  return (
    <div data-page="market-intelligence" className="bg-white text-[#1D1722]">
      <style>
        {"body:has([data-page='market-intelligence']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"}
      </style>
      <HeroSection />
      <OverviewSections />
      <ProvenanceAndMonitoringSection />
      <WorkflowsAndGovernanceSection />
      <ConversionAndFooterBands />
    </div>
  );
}
