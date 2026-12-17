import type { Metadata } from 'next';
import {
  HeroSection,
  ScopeSection,
  EcosystemAndFrictionSection,
  LifecycleAndSpecimenSection,
  PathwaysAndDependenciesSection,
  AudienceAndTruthSection,
  TalvrinAndGovernanceSection,
  HowWorksAndPartnersSection,
  ActionFaqAndTrailSection,
} from '@/components/financial-markets';

export const metadata: Metadata = {
  title: 'Financial Markets | Focus Areas | Zoiko Markets',
  description:
    'Financial markets depend on trustworthy information, repeatable research and infrastructure that connects people, systems and decisions. Zoiko Markets builds and owns specialist businesses focused on those underlying capabilities.',
};

export default function FinancialMarketsPage() {
  return (
    <div data-page="financial-markets" className="min-h-screen bg-white text-[#1D1722]">
      <style>
        {"body:has([data-page='financial-markets']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"}
      </style>
      <HeroSection />
      <ScopeSection />
      <EcosystemAndFrictionSection />
      <LifecycleAndSpecimenSection />
      <PathwaysAndDependenciesSection />
      <AudienceAndTruthSection />
      <TalvrinAndGovernanceSection />
      <HowWorksAndPartnersSection />
      <ActionFaqAndTrailSection />
    </div>
  );
}
