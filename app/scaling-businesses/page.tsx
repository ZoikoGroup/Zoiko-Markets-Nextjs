import type { Metadata } from "next";
import {
  HeroSection,
  StatusStripSection,
  WhatScalingMeansSection,
  FiveLeversBentoSection,
  OwnershipModelSplitSection,
  StageLifecycleSection,
  LeverDeepDivesSection,
  EscalationMatrixSection,
  EvidenceLoopSection,
  TalvrinSection,
  RiskPathwaysSection,
  QualificationInquirySection,
  RelatedPagesSection,
  FaqSection,
  LimitationsStripSection,
  PublicationSection,
} from "@/components/scaling-businesses";

export const metadata: Metadata = {
  title: "Scaling Businesses | Our Approach | Zoiko Markets",
  description:
    "How Zoiko Markets builds stronger specialist businesses through active ownership, common governance, reusable strategic capabilities, and five enterprise-value levers.",
};

export default function ScalingBusinessesPage() {
  return (
    <div
      data-page="scaling-businesses"
      className="min-h-screen bg-white text-[#1D1722]"
    >
      <style>
        {
          "body:has([data-page='scaling-businesses']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"
        }
      </style>
      <HeroSection />
      <StatusStripSection />
      <WhatScalingMeansSection />
      <FiveLeversBentoSection />
      <OwnershipModelSplitSection />
      <StageLifecycleSection />
      <LeverDeepDivesSection />
      <EscalationMatrixSection />
      <EvidenceLoopSection />
      <TalvrinSection />
      <RiskPathwaysSection />
      <QualificationInquirySection />
      <RelatedPagesSection />
      <FaqSection />
      <LimitationsStripSection />
      <PublicationSection />
    </div>
  );
}
