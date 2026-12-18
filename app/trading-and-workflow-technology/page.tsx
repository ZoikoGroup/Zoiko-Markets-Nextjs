import type { Metadata } from "next";
import {
  HeroAndFrictionSections,
  LedgerRelatedEngagementFaqAndPublicationSections,
  RisksReliabilityA11yAndAdoptionSections,
  WorkflowRolesAndProvenanceSections,
  WorkspaceBoundariesAndIntegrationSections,
} from "@/components/trading-and-workflow-technology";

export const metadata: Metadata = {
  title: "Trading & Workflow Technology | Focus Areas | Zoiko Markets",
  description:
    "A strategic focus on systems that help market teams research, review, collaborate and coordinate complex workflows with clearer evidence and control.",
};

export default function TradingAndWorkflowTechnologyPage() {
  return (
    <div
      data-page="trading-and-workflow-technology"
      className="min-h-screen bg-white text-[#1D1722]"
    >
      <style>
        {
          "body:has([data-page='trading-and-workflow-technology']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"
        }
      </style>
      <HeroAndFrictionSections />
      <WorkflowRolesAndProvenanceSections />
      <WorkspaceBoundariesAndIntegrationSections />
      <RisksReliabilityA11yAndAdoptionSections />
      <LedgerRelatedEngagementFaqAndPublicationSections />
    </div>
  );
}
