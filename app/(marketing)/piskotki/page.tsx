import { cookiesContent } from "@/content/legal/cookies";
import { buildLegalMetadata, LegalPage } from "@/components/legal/legal-page";

export const metadata = buildLegalMetadata(cookiesContent);

export default function CookiesPage() {
  return <LegalPage content={cookiesContent} />;
}
