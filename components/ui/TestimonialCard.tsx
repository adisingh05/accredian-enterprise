import { Quote } from "lucide-react";
import type { Testimonial } from "@/types";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <figure className="flex h-full flex-col justify-between rounded-2xl bg-ink p-8 text-paper">
      <Quote className="mb-6 h-8 w-8 text-amber" aria-hidden="true" />
      <blockquote className="flex-1 text-lg leading-relaxed">
        {testimonial.quote}
      </blockquote>
      <figcaption className="mt-8 border-t border-paper/15 pt-4">
        <p className="font-semibold">{testimonial.name}</p>
        <p className="text-sm text-paper/65">
          {testimonial.role}, {testimonial.company}
        </p>
      </figcaption>
    </figure>
  );
}
