"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function Hero() {
  function scrollToLeadForm() {
    document.getElementById("lead-form")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section id="top" className="relative overflow-hidden bg-paper">
      <div className="absolute inset-0 bg-grain-gradient" aria-hidden="true" />
      <Container className="relative section-padding grid gap-12 md:grid-cols-2 md:items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-amber-dark">
            Enterprise Upskilling
          </p>
          <h1 className="text-4xl font-semibold leading-[1.1] text-ink md:text-6xl">
            Next-gen expertise, built for your enterprise.
          </h1>
          <p className="mt-6 max-w-lg text-lg text-graphite/80">
            Structured, cohort-based learning across AI, data, product, and
            leadership, co-designed with academic partners and reported on
            like a real business metric.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button variant="primary" size="lg" onClick={scrollToLeadForm}>
              Enquire Now
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              variant="ghost"
              size="lg"
              onClick={() =>
                document
                  .getElementById("value-props")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              See how it works
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative"
        >
          <div className="rounded-3xl border border-ink/10 bg-ink p-8 text-paper shadow-xl md:p-10">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-paper/50">
              Cohort Transcript
            </p>
            <div className="mt-6 space-y-4">
              {[
                { label: "GenAI for Product Teams", status: "In progress" },
                { label: "Applied Data Science", status: "Week 6 / 10" },
                { label: "Leadership Fundamentals", status: "Completed" },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between border-b border-paper/10 pb-4 last:border-0 last:pb-0"
                >
                  <span className="text-sm">{row.label}</span>
                  <span className="font-mono text-xs text-amber">
                    {row.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
