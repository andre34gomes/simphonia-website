import type { Metadata } from "next";
import { AboutHero } from "@/components/about/about-hero";
import { AboutStory } from "@/components/about/about-story";
import { AboutValues } from "@/components/about/about-values";
import { AboutTeamCta } from "@/components/about/about-team-cta";
import { JsonLd } from "@/components/shared/json-ld";
import { canonicalUrl } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: canonicalUrl("/about") },
  description:
    "Simphonia was born from a travel frustration in Tokyo. Learn our story, our values, and the team building instant global eSIM connectivity.",
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("About", "/about")} />
      <AboutHero />
      <AboutStory />
      <AboutValues />
      <AboutTeamCta />
    </>
  );
}
