import type { Metadata } from "next";
import {
  CanalBridgeSplitSection,
  EvidenceRecordSection,
  FiveRolesSection,
  FourWaysPatternsSection,
  HeroSection,
  InPlaceFirstSection,
  OneGatewaySection,
  OnThisPageNavSection,
  ProtectedByDesignSection,
  QuestionsSection,
  RelatedFocusAreasSection,
  SevenChecksSection,
  SevenMomentsSection,
  SevenStepsSection,
  TwoRecordsSection,
  WhatWeDoNotDoSection,
  WhyPortfolioSection,
  WorkflowFailsSection,
  WorkingTogetherSection,
} from "@/components/transaction-enablement-infrastructure";

export const metadata: Metadata = {
  title: "Transaction-Enablement Infrastructure | Focus Areas | Zoiko Markets",
  description:
    "Explore how governed controls, orchestration, integration and evidence can support complex financial workflows. A Zoiko Markets strategic portfolio focus, not a public execution or settlement service.",
};

export default function TransactionEnablementInfrastructurePage() {
  return (
    <div
      data-page="transaction-enablement-infrastructure"
      className="min-h-screen bg-[#F7F8F3] text-[#1F2925]"
    >
      <style>
        {
          "body:has([data-page='transaction-enablement-infrastructure']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"
        }
      </style>
      <main>
        <HeroSection />
        <OnThisPageNavSection />
        <CanalBridgeSplitSection />
        <SevenStepsSection />
        <FiveRolesSection />
        <FourWaysPatternsSection />
        <EvidenceRecordSection />
        <OneGatewaySection />
        <SevenChecksSection />
        <WorkflowFailsSection />
        <SevenMomentsSection />
        <TwoRecordsSection />
        <WhatWeDoNotDoSection />
        <ProtectedByDesignSection />
        <InPlaceFirstSection />
        <WhyPortfolioSection />
        <WorkingTogetherSection />
        <QuestionsSection />
        <RelatedFocusAreasSection />
      </main>
    </div>
  );
}
