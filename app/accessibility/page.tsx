import type { Metadata } from 'next';
import {
  AccessibilityPrinciplesSection,
  DocumentsAndSupportSection,
  FaqSection,
  FeedbackAndLifecycleSection,
  HeroSection,
  KnownLimitationsSection,
  LedgerSection,
  PracticalSupportSection,
  ProcurementNextStepsSection,
  RelatedResourcesSection,
  StandardsSection,
  StatusAccuracySection,
} from '@/components/accessibility';

export const metadata: Metadata = {
  title: 'Accessibility | Zoiko Markets',
  description:
    'Zoiko Markets accessibility design principles, target standards, barrier reporting approach, and review status.',
};

export default function AccessibilityPage() {
  return (
    <div data-page="accessibility" className="min-h-screen bg-white text-[#1D1722]">
      <style>
        {"body:has([data-page='accessibility']) > header { border-bottom-width: 0; }"}
      </style>
      <HeroSection />
      <StatusAccuracySection />
      <AccessibilityPrinciplesSection />
      <PracticalSupportSection />
      <StandardsSection />
      <KnownLimitationsSection />
      <FeedbackAndLifecycleSection />
      <DocumentsAndSupportSection />
      <ProcurementNextStepsSection />
      <FaqSection />
      <RelatedResourcesSection />
      <LedgerSection />
    </div>
  );
}
