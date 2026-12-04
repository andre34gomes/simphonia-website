import type { Metadata } from "next";
import { SupportHero } from "@/components/support/support-hero";
import { SupportFaq } from "@/components/support/support-faq";
import { SupportContactForm } from "@/components/support/support-contact-form";
import { SupportChannels } from "@/components/support/support-channels";
import { JsonLd } from "@/components/shared/json-ld";
import { SUPPORT_FAQS } from "@/data/support-faqs";
import { canonicalUrl } from "@/lib/seo";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Support",
  alternates: { canonical: canonicalUrl("/support") },
  description:
    "Find answers to common questions about Simphonia's eSIM plans, or get in touch with our support team — available 24/7.",
};

export default function SupportPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("Support", "/support")} />
      <JsonLd data={faqJsonLd(SUPPORT_FAQS)} />
      <SupportHero />
      <SupportFaq />
      <SupportContactForm />
      <SupportChannels />
    </>
  );
}
