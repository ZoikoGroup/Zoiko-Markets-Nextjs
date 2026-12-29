import type { Metadata } from "next";
import {
  HeroSection,
  RelatedPoliciesSection,
  TermsArticle,
  TermsTocSidebar,
} from "@/components/terms-of-use";

export const metadata: Metadata = {
  title: "Terms of Use | Legal & Trust | Zoiko Markets",
  description:
    "The terms that apply when you use the Zoiko Markets corporate website. Operated by Zoiko Markets Inc., within Zoiko Financial Group Inc.",
};

export default function TermsOfUsePage() {
  return (
    <div data-page="terms-of-use" className="min-h-screen bg-white text-[#1D1722]">
      <style>
        {
          "body:has([data-page='terms-of-use']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"
        }
      </style>
      <main className="flex flex-col items-stretch gap-[56px]">
        <HeroSection />
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[40px] px-[20px] pt-0 pb-[40px] lg:flex-row lg:gap-[64px] lg:px-[40px]">
          <TermsTocSidebar />
          <TermsArticle />
        </div>
        <RelatedPoliciesSection />
      </main>
    </div>
  );
}
