import type { Metadata } from "next";
import {
  AiUseCasesPortfolioAndGovernanceSections,
  EvidenceDataAndSafetySections,
  HeroAndOverviewSections,
  LayersAndWorkflowSections,
} from "@/components/market-technology";

export const metadata: Metadata = {
  title: "Market Technology | Focus Areas | Zoiko Markets",
  description:
    "Explore how specialist market technology can help participants work with evidence, information and governed workflows.",
};

export default function MarketTechnologyPage() {
  return (
    <div data-page="market-technology" className="min-h-screen bg-white text-[#1D1722]">
      <style>
        {"body:has([data-page='market-technology']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"}
      </style>
      <HeroAndOverviewSections />
      <LayersAndWorkflowSections />
      <EvidenceDataAndSafetySections />
      <AiUseCasesPortfolioAndGovernanceSections />
    </div>
  );
}
