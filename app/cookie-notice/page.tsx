import type { Metadata } from "next";
import {
  CookieArticle,
  CookieTocSidebar,
  HeroSection,
  RelatedPoliciesSection,
} from "@/components/cookie-notice";

export const metadata: Metadata = {
  title: "Cookie Notice | Legal & Trust | Zoiko Markets",
  description:
    "Which cookies and similar technologies the Zoiko Markets corporate website uses, why we use them, and how you can control them.",
};

export default function CookieNoticePage() {
  return (
    <div data-page="cookie-notice" className="min-h-screen bg-white text-[#1D1722]">
      <style>
        {
          "body:has([data-page='cookie-notice']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"
        }
      </style>
      <main className="flex flex-col items-stretch gap-[56px]">
        <HeroSection />
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[40px] px-[20px] pt-0 pb-[40px] lg:flex-row lg:gap-[64px] lg:px-[40px]">
          <CookieTocSidebar />
          <CookieArticle />
        </div>
        <RelatedPoliciesSection />
      </main>
    </div>
  );
}
