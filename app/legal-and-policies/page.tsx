import type { Metadata } from 'next';
import {
  AudienceRouterSection,
  CorporateBoundariesSection,
  CurrencySection,
  ExplainersSection,
  FaqSection,
  GovernanceTrustSection,
  HeroSection,
  LedgerSection,
  LifecycleSection,
  NoticesIndexSection,
  RightsContactSection,
  StatesSection,
} from '@/components/legal-and-policies';

export const metadata: Metadata = {
  title: 'Legal & Policies | Zoiko Markets',
  description:
    'Zoiko Markets directory of legal notices, document currency, policy lifecycle, and entity boundaries.',
};

export default function LegalAndPoliciesPage() {
  return (
    <div data-page="legal-and-policies" className="min-h-screen bg-white text-[#1D1722]">
      <style>
        {
          "body:has([data-page='legal-and-policies']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"
        }
      </style>
      <HeroSection />
      <AudienceRouterSection />
      <NoticesIndexSection />
      <CurrencySection />
      <ExplainersSection />
      <CorporateBoundariesSection />
      <LifecycleSection />
      <StatesSection />
      <RightsContactSection />
      <FaqSection />
      <GovernanceTrustSection />
      <LedgerSection />
    </div>
  );
}
