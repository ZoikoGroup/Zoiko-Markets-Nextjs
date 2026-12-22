import type { Metadata } from 'next';
import {
  AssuranceEvidenceSection,
  ConcernsSection,
  EntityBoundariesSection,
  EvidenceKeySection,
  FaqSection,
  HeroSection,
  LedgerSection,
  PrinciplesSection,
  ProcurementSection,
  ReadinessSection,
  RelatedResourcesSection,
} from '@/components/security';

export const metadata: Metadata = {
  title: 'Security | Zoiko Markets',
  description:
    'Zoiko Markets holding-company information security posture, operational resilience boundaries, and verification framework.',
};

export default function SecurityPage() {
  return (
    <main className="min-h-screen bg-white text-[#1D1722]">
      <HeroSection />
      <EvidenceKeySection />
      <EntityBoundariesSection />
      <PrinciplesSection />
      <ReadinessSection />
      <AssuranceEvidenceSection />
      <ConcernsSection />
      <ProcurementSection />
      <FaqSection />
      <RelatedResourcesSection />
      <LedgerSection />
    </main>
  );
}
