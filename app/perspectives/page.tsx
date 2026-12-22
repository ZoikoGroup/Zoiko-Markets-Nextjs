import type { Metadata } from "next";
import {
  AudiencePathsSection,
  BoundariesBandSection,
  ClassificationSection,
  ContactAndUpdatesSection,
  CorrectionsSection,
  EditorialStandardsSection,
  FaqSection,
  HeroAndFanSection,
  LibrarySection,
  PerspectiveAnatomySection,
  PublicationLedgerSection,
  RelatedPathwaysSection,
  SourcesAndAttributionSection,
  TopicsSection,
} from "@/components/perspectives";

export const metadata: Metadata = {
  title: "Perspectives | Insights | Zoiko Markets",
  description:
    "Explore Zoiko Markets’ corporate viewpoints on market intelligence, financial data, infrastructure and the practices that help make information more traceable.",
};

export default function PerspectivesPage() {
  return (
    <div
      data-page="perspectives"
      className="min-h-screen bg-white text-[#1D1722]"
    >
      <style>
        {
          "body:has([data-page='perspectives']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"
        }
      </style>
      <HeroAndFanSection />
      <ClassificationSection />
      <LibrarySection />
      <TopicsSection />
      <AudiencePathsSection />
      <EditorialStandardsSection />
      <SourcesAndAttributionSection />
      <PerspectiveAnatomySection />
      <CorrectionsSection />
      <BoundariesBandSection />
      <ContactAndUpdatesSection />
      <FaqSection />
      <RelatedPathwaysSection />
      <PublicationLedgerSection />
    </div>
  );
}
