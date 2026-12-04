/**
 * Shared schema for legal documents (privacy.json, terms.json), mirrored
 * byte-for-byte from the backend (simphonia-be, src/main/resources/legal/);
 * run `npm run check:legal` after syncing. A paragraph carries either plain
 * `text` or `html` whose only markup is `<a href="...">` links.
 */
export type LegalContentBlock =
  | { type: "heading"; level: 3 | 4; text: string }
  | { type: "paragraph"; text: string }
  | { type: "paragraph"; html: string }
  | { type: "list"; items: string[] };

interface LegalSection {
  id: string;
  title: string;
  content: LegalContentBlock[];
}

export interface LegalDocument {
  type: "privacy" | "terms";
  language: string;
  lastUpdated: string;
  title: string;
  heroLabel: string;
  heroHeading1: string;
  heroHeading2: string;
  intro: string;
  sections: LegalSection[];
}
