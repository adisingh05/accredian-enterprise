import { Container } from "@/components/ui/Container";
import { PARTNERS } from "@/lib/data";

export function PartnersMarquee() {
  return (
    <section className="section-padding bg-mist">
      <Container>
        <p className="text-center font-mono text-xs uppercase tracking-[0.2em] text-graphite/50">
          Programs co-designed with
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {PARTNERS.map((partner) => (
            <span
              key={partner.id}
              className="font-display text-lg font-medium text-ink/60 md:text-xl"
            >
              {partner.name}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}
