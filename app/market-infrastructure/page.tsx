import type { Metadata } from "next";
import {
  AccessCheckSection,
  AccountabilitySection,
  AuthorizationSection,
  CapabilitiesSection,
  ConnectivityMattersSection,
  DataRightsSection,
  FiveGroupsHubSection,
  FocusAndAvailabilitySection,
  FourPrinciplesSection,
  HeroSection,
  KeepReadingSection,
  MessageFlowSection,
  OnThisPageNavSection,
  OwnershipSection,
  PortfolioFitSection,
  ResilienceGridSection,
  SixWordsSection,
  StraightAnswersSection,
  StrategicPartnershipsSection,
} from "@/components/market-infrastructure";

export const metadata: Metadata = {
  title: "Market Infrastructure | Zoiko Markets",
  description:
    "Zoiko Markets focuses on the infrastructure that helps market participants, systems, venues and data work together with clearer accountability and traceability.",
};

export default function MarketInfrastructurePage() {
  return (
    <div
      data-page="market-infrastructure"
      className="min-h-screen bg-[#F7F8F3] text-[#1F2925]"
    >
      <style>
        {
          "body:has([data-page='market-infrastructure']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"
        }
      </style>
      <main>
        <HeroSection />
        <OnThisPageNavSection />
        <FocusAndAvailabilitySection />
        <FiveGroupsHubSection />
        <ConnectivityMattersSection />
        <CapabilitiesSection />
        <MessageFlowSection />
        <AccessCheckSection />
        <SixWordsSection />
        <ResilienceGridSection />
        <AccountabilitySection />
        <AuthorizationSection />
        <DataRightsSection />
        <FourPrinciplesSection />
        <OwnershipSection />
        <PortfolioFitSection />
        <StrategicPartnershipsSection />
        <StraightAnswersSection />
        <KeepReadingSection />
      </main>
    </div>
  );
}
