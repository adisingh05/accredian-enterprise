"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQItem } from "@/components/ui/FAQItem";
import { FAQS } from "@/lib/data";

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  return (
    <section id="faq" className="section-padding bg-mist">
      <Container className="max-w-3xl">
        <SectionHeading
          align="center"
          eyebrow="Questions"
          title="Everything you need to know before enquiring."
        />
        <div className="mt-10">
          {FAQS.map((item) => (
            <FAQItem
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
