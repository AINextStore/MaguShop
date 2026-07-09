import { returnsContent } from "@/content/legal/returns";
import { buildLegalMetadata, LegalPage } from "@/components/legal/legal-page";

export const metadata = buildLegalMetadata(returnsContent);

export default function ReturnsPage() {
  return <LegalPage content={returnsContent} />;
}
