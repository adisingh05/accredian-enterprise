import { Container } from "@/components/ui/Container";
import { StatCounter } from "@/components/ui/StatCounter";
import { STATS } from "@/lib/data";

export function StatsBand() {
  return (
    <section className="bg-ink py-12 md:py-16">
      <Container>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-6">
          {STATS.map((stat, index) => (
            <StatCounter key={stat.id} stat={stat} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
