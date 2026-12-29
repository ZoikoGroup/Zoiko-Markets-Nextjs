import type { Metadata } from "next";
import {
  HeroSection,
  PrivacyArticle,
  PrivacyTocSidebar,
  RelatedPoliciesSection,
} from "@/components/privacy-notice";

export const metadata: Metadata = {
  title: "Privacy Notice | Legal & Trust | Zoiko Markets",
  description:
    "How Zoiko Markets collects, uses, shares and protects personal information when you visit our website, subscribe to updates or contact us.",
};

export default function PrivacyNoticePage() {
  return (
    <div data-page="privacy-notice" className="min-h-screen bg-white text-[#1D1722]">
      <style>
        {
          "body:has([data-page='privacy-notice']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"
        }
      </style>
      <main className="flex flex-col items-stretch gap-[56px]">
        <HeroSection />
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[40px] px-[20px] pt-0 pb-[40px] lg:flex-row lg:gap-[64px] lg:px-[40px]">
          <PrivacyTocSidebar />
          <PrivacyArticle />
        </div>
        <RelatedPoliciesSection />
      </main>
    </div>
  );
}
