import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { FEATURES } from "@/lib/data";

export function ValueProps() {
  return (
    <section id="value-props" className="section-padding bg-paper">
      <Container>
        <SectionHeading
          eyebrow="Why enterprises choose us"
          title="Learning built like infrastructure, not a webinar series."
          description="Every program is scoped, staffed, and measured the way you'd expect from a system your business depends on."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      </Container>
    </section>
  );
}
