import { APP_STORE_URL, PLAY_STORE_URL } from "@/data/nav";
import { canonicalUrl } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

const ORG_ID = `${SITE_URL}/#organization`;

/** Organization entity, referenced by the other schemas via @id. */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: "Simphonia",
    url: canonicalUrl("/"),
    logo: new URL("/icon-512.png", SITE_URL).toString(),
    email: "support@simphonia.pt",
    sameAs: ["https://instagram.com/simphonia.pt"],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "support@simphonia.pt",
      availableLanguage: "English",
    },
  };
}

/** WebSite entity for the whole site. */
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Simphonia",
    url: canonicalUrl("/"),
    publisher: { "@id": ORG_ID },
    inLanguage: "en",
  };
}

/** Mobile app listing for the iOS/Android store links. */
export function mobileAppJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "Simphonia",
    applicationCategory: "TravelApplication",
    operatingSystem: "iOS, Android",
    description:
      "Instant eSIM activation for travel in 200+ countries with transparent pricing and AI-powered support.",
    publisher: { "@id": ORG_ID },
    installUrl: [APP_STORE_URL, PLAY_STORE_URL],
  };
}

/** BreadcrumbList for a top-level page (Home > name). */
export function breadcrumbJsonLd(name: string, path: `/${string}`) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
      { "@type": "ListItem", position: 2, name, item: canonicalUrl(path) },
    ],
  };
}

/** FAQPage; only use where the same Q&A is visible on the page. */
export function faqJsonLd(faqs: ReadonlyArray<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}
