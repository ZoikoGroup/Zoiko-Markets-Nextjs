import type { Metadata } from "next";
import {
  AiControlsExceptionsExampleSections,
  FitnessRecordAndHumanReviewSections,
  FrictionLifecycleAndEvidenceSections,
  HeroTruthAndAudienceSections,
  InteropTalvrinFaqPartnerRelatedPublicationSections,
} from "@/components/decision-infrastructure";

export const metadata: Metadata = {
  title: "Decision Infrastructure | Focus Areas | Zoiko Markets",
  description:
    "Explore the evidence, review processes and decision records that can make market decisions easier to trace, challenge and revisit.",
};

export default function DecisionInfrastructurePage() {
  return (
    <div data-page="decision-infrastructure" className="min-h-screen bg-white text-[#1D1722]">
      <style>
        {
          "body:has([data-page='decision-infrastructure']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"
        }
      </style>
      <HeroTruthAndAudienceSections />
      <FrictionLifecycleAndEvidenceSections />
      <FitnessRecordAndHumanReviewSections />
      <AiControlsExceptionsExampleSections />
      <InteropTalvrinFaqPartnerRelatedPublicationSections />
    </div>
  );
}
