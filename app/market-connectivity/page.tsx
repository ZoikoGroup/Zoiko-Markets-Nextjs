import type { Metadata } from "next";
import {
  ActorLifecycleAndMessageSections,
  HeroAndOverviewSections,
  PerimeterPartnershipAndGovernanceSections,
  RightsIdentityAndPrinciplesSections,
} from "@/components/market-connectivity";

export const metadata: Metadata = {
  title: "Market Connectivity | Focus Areas | Zoiko Markets",
  description:
    "Connecting market participants, systems and information is a strategic infrastructure priority for Zoiko Markets.",
};

export default function MarketConnectivityPage() {
  return (
    <div data-page="market-connectivity" className="min-h-screen bg-white text-[#1D1722]">
      <style>
        {"body:has([data-page='market-connectivity']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"}
      </style>
      <HeroAndOverviewSections />
      <ActorLifecycleAndMessageSections />
      <RightsIdentityAndPrinciplesSections />
      <PerimeterPartnershipAndGovernanceSections />
    </div>
  );
}
