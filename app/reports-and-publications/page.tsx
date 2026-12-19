import type { Metadata } from "next";
import {
  BoundariesBandSection,
  CitationSection,
  ClearStatesSection,
  CorrectionsSection,
  EditorialGovernanceSection,
  FaqSection,
  FormatsSection,
  HeroSection,
  LibrarySection,
  MethodologySection,
  PublicationLedgerSection,
  PublicationTaxonomySection,
  QualifiedConversionSection,
  RecordAnatomySection,
  RelatedPathwaysSection,
  TaskRouterSection,
} from "@/components/reports-and-publications";

export const metadata: Metadata = {
  title: "Reports & Publications | Insights | Zoiko Markets",
  description:
    "Explore longer-form corporate reports, research publications and methodology materials from Zoiko Markets when approved materials are available.",
};

export default function ReportsAndPublicationsPage() {
  return (
    <div
      data-page="reports-and-publications"
      className="min-h-screen bg-white text-[#1D1722]"
    >
      <style>
        {
          "body:has([data-page='reports-and-publications']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"
        }
      </style>
      <HeroSection />
      <TaskRouterSection />
      <PublicationTaxonomySection />
      <LibrarySection />
      <RecordAnatomySection />
      <CitationSection />
      <MethodologySection />
      <CorrectionsSection />
      <FormatsSection />
      <ClearStatesSection />
      <EditorialGovernanceSection />
      <BoundariesBandSection />
      <QualifiedConversionSection />
      <FaqSection />
      <RelatedPathwaysSection />
      <PublicationLedgerSection />
    </div>
  );
}
