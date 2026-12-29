import type { Metadata } from "next";
import {
  AccessibilityArticle,
  AccessibilityTocSidebar,
  HeroSection,
  RelatedPoliciesSection,
} from "@/components/accessibility-statement";

export const metadata: Metadata = {
  title: "Accessibility | Legal & Trust | Zoiko Markets",
  description:
    "Zoiko Markets Accessibility Statement explaining our WCAG 2.2 Level AA target, testing approach, known limitations, and how to report barriers or request alternative formats.",
};

export default function AccessibilityStatementPage() {
  return (
    <div
      data-page="accessibility-statement"
      className="min-h-screen bg-white text-[#1D1722]"
    >
      <style>
        {
          "body:has([data-page='accessibility-statement']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"
        }
      </style>
      <main className="flex flex-col items-stretch gap-[56px]">
        <HeroSection />
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[40px] px-[20px] pt-0 pb-[40px] lg:flex-row lg:gap-[64px] lg:px-[40px]">
          <AccessibilityTocSidebar />
          <AccessibilityArticle />
        </div>
        <RelatedPoliciesSection />
      </main>
    </div>
  );
}
