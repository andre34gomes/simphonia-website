import type { Metadata } from "next";
import { LostInTransit } from "@/components/not-found/lost-in-transit";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you're looking for doesn't exist. Let's get you back on track.",
};

/**
 * Root 404: rendered for unmatched URLs and any `notFound()` call, inside the
 * root layout so the header and footer stay available.
 */
export default function NotFound() {
  return <LostInTransit />;
}
