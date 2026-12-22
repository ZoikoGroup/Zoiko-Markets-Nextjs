import type { Metadata } from "next";
import {
  AudienceSection,
  BoundariesBandSection,
  CompanyContextSection,
  CorrectionsSection,
  EvidenceStandardSection,
  FaqSection,
  HeroThreeDoorwaysSection,
  LatestInsightsEmptySection,
  PathwaysSection,
  PublicationLedgerSection,
  ResearchQuestionSection,
  ScopeSection,
  TalvrinContextSection,
  TopicsGridSection,
} from "@/components/insights-overview";

export const metadata: Metadata = {
  title: "Insights Overview | Zoiko Markets",
  description:
    "Perspectives on the information, systems and governance behind better-functioning markets at Zoiko Markets.",
};

export default function InsightsOverviewPage() {
  return (
    <div
      data-page="insights-overview"
      className="min-h-screen bg-white text-[#1D1722]"
    >
      <style>
        {
          "body:has([data-page='insights-overview']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"
        }
      </style>
      <HeroThreeDoorwaysSection />
      <ScopeSection />
      <LatestInsightsEmptySection />
      <TopicsGridSection />
      <PathwaysSection />
      <AudienceSection />
      <EvidenceStandardSection />
      <CorrectionsSection />
      <TalvrinContextSection />
      <CompanyContextSection />
      <BoundariesBandSection />
      <ResearchQuestionSection />
      <FaqSection />
      <PublicationLedgerSection />
    </div>
  );
}
