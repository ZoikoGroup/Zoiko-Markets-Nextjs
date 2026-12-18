import type { Metadata } from 'next';
import {
  HeroSection,
  NoteBanner,
  StructureSection,
  DoctrineSection,
  FiveFunctionsSection,
  DecisionRightsSection,
  StewardshipSection,
  CapitalSection,
  OperatingModelSection,
  ValueCreationSection,
  TalvrinContextSection,
  ExampleFlowSection,
  PathwaysSection,
  QuestionsSection,
  DiscussOpportunitySection,
  ContinueSection,
} from '@/components/our-approach-overview';

export const metadata: Metadata = {
  title: 'Our Approach Overview | Zoiko Markets',
  description:
    'Zoiko Markets combines holding-company portfolio stewardship, capital discipline, governance and reusable strategic capabilities with operating-company expertise and day-to-day decision-making.',
};

export default function OurApproachOverviewPage() {
  return (
    <div data-page="our-approach-overview" className="min-h-screen bg-[#F7F8F3] text-[#1F2925]">
      <style>
        {"body:has([data-page='our-approach-overview']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"}
      </style>
      <HeroSection />
      <NoteBanner />
      <StructureSection />
      <DoctrineSection />
      <FiveFunctionsSection />
      <DecisionRightsSection />
      <StewardshipSection />
      <CapitalSection />
      <OperatingModelSection />
      <ValueCreationSection />
      <TalvrinContextSection />
      <ExampleFlowSection />
      <PathwaysSection />
      <QuestionsSection />
      <DiscussOpportunitySection />
      <ContinueSection />
    </div>
  );
}
