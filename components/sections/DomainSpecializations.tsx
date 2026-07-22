import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DomainPill } from "@/components/ui/DomainPill";
import { DOMAINS } from "@/lib/data";

export function DomainSpecializations() {
  return (
    <section id="specializations" className="section-padding bg-paper">
      <Container>
        <SectionHeading
          eyebrow="Specializations"
          title="Seven domains. One accountable delivery model."
        />
        <div className="mt-10 flex gap-3 overflow-x-auto pb-2 md:flex-wrap md:overflow-visible">
          {DOMAINS.map((domain) => (
            <DomainPill key={domain.id} domain={domain} />
          ))}
        </div>
      </Container>
    </section>
  );
}
