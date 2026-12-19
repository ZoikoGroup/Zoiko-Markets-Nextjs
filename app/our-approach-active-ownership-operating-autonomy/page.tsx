import type { Metadata } from 'next';
import {
  ContinueSection,
  DecisionRightsSection,
  EscalationSection,
  EvidenceSection,
  HeroSection,
  InPracticeSection,
  IndependenceSection,
  LocalMarketsSection,
  OperatingRhythmSection,
  PhotoStripSection,
  PrincipleSection,
  QuestionsSection,
  ReviewAndSharedServicesSection,
  TopNoteBanner,
  WhoOwnsWhatSection,
} from '@/components/our-approach-active-ownership-operating-autonomy';

export const metadata: Metadata = {
  title: 'Operating Autonomy | Our Approach | Zoiko Markets',
  description:
    'We centralize the capabilities that create leverage while enabling operating businesses to make market-specific product and customer decisions.',
};

export default function OurApproachActiveOwnershipOperatingAutonomyPage() {
  return (
    <div
      data-page="our-approach-active-ownership-operating-autonomy"
      className="min-h-screen bg-[#F7F8F3] text-[#1F2925]"
    >
      <style>
        {
          "body:has([data-page='our-approach-active-ownership-operating-autonomy']) > header { border-bottom-width: 1px; border-bottom-color: #DCDED9; }"
        }
      </style>
      <HeroSection />
      <TopNoteBanner />
      <PrincipleSection />
      <WhoOwnsWhatSection />
      <DecisionRightsSection />
      <OperatingRhythmSection />
      <EscalationSection />
      <ReviewAndSharedServicesSection />
      <LocalMarketsSection />
      <InPracticeSection />
      <IndependenceSection />
      <EvidenceSection />
      <PhotoStripSection />
      <QuestionsSection />
      <ContinueSection />
    </div>
  );
}
