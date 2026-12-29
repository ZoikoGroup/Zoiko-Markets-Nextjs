import type { Metadata } from "next";
import {
  HeroSection,
  RelatedPoliciesSection,
  SecurityArticle,
  SecurityTocSidebar,
} from "@/components/security-and-disclosure";

export const metadata: Metadata = {
  title: "Security | Legal & Trust | Zoiko Markets",
  description:
    "How Zoiko Markets protects corporate systems and information, how to report a potential vulnerability, and how partners can request security information.",
};

export default function SecurityAndDisclosurePage() {
  return (
    <div
      data-page="security-and-disclosure"
      className="min-h-screen bg-white text-[#1D1722]"
    >
      <style>
        {
          "body:has([data-page='security-and-disclosure']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"
        }
      </style>
      <main className="flex flex-col items-stretch gap-[56px]">
        <HeroSection />
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[40px] px-[20px] pt-0 pb-[40px] lg:flex-row lg:gap-[64px] lg:px-[40px]">
          <SecurityTocSidebar />
          <SecurityArticle />
        </div>
        <RelatedPoliciesSection />
      </main>
    </div>
  );
}
