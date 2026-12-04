import type { Metadata } from "next";
import { HiwHero } from "@/components/how-it-works/hiw-hero";
import { HiwSteps } from "@/components/how-it-works/hiw-steps";
import { HiwCta } from "@/components/how-it-works/hiw-cta";
import { JsonLd } from "@/components/shared/json-ld";
import { canonicalUrl } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "How It Works",
  alternates: { canonical: canonicalUrl("/how-it-works") },
  description:
    "Choose your destination, purchase in seconds, and connect instantly. See how Simphonia gets travelers online in under 2 minutes.",
};

export default function HowItWorksPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("How It Works", "/how-it-works")} />
      <HiwHero />
      <HiwSteps />
      <HiwCta />
    </>
  );
}
