import { privacyContent } from "@/content/legal/privacy";
import { buildLegalMetadata, LegalPage } from "@/components/legal/legal-page";

export const metadata = buildLegalMetadata(privacyContent);

export default function PrivacyPage() {
  return <LegalPage content={privacyContent} />;
}
