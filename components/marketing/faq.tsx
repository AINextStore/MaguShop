import { Accordion } from "@/components/ui/accordion";
import { SectionHeader } from "@/components/ui/section-header";
import { Section } from "@/components/ui/section";
import { fallbackFaq } from "@/lib/woocommerce/fallback";

export function FAQ() {
  return (
    <Section id="faq" variant="default" className="!py-14 md:!py-20">
      <SectionHeader
        label="Pogosta vprašanja"
        title="Vse, kar morate vedeti"
        description="Odgovori na najpogostejša vprašanja pred nakupom."
      />
      <div className="mx-auto mt-10 max-w-3xl lg:mt-12">
        <Accordion items={fallbackFaq} />
      </div>
    </Section>
  );
}
