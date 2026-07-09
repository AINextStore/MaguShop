import { termsContent } from "@/content/legal/terms";
import { buildLegalMetadata, LegalPage } from "@/components/legal/legal-page";

export const metadata = buildLegalMetadata(termsContent);

export default function TermsPage() {
  return <LegalPage content={termsContent} />;
}
