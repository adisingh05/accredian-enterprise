import { Linkedin, Twitter, Youtube } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { DOMAINS } from "@/lib/data";

const SOCIALS = [
  { id: "linkedin", label: "LinkedIn", href: "#", Icon: Linkedin },
  { id: "twitter", label: "Twitter", href: "#", Icon: Twitter },
  { id: "youtube", label: "YouTube", href: "#", Icon: Youtube },
];

export function Footer() {
  return (
    <footer className="bg-ink text-paper/80">
      <Container className="section-padding grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-xl font-semibold text-paper">
            Accredian <span className="text-amber">Enterprise</span>
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            Structured upskilling programs for enterprise teams, co-designed
            with academic partners and backed by real-time progress
            reporting.
          </p>
          <div className="mt-6 flex gap-3">
            {SOCIALS.map(({ id, label, href, Icon }) => (
              <a
                key={id}
                href={href}
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-paper/20 transition-colors hover:border-amber hover:text-amber"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-paper/50">
            Specializations
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            {DOMAINS.slice(0, 5).map((domain) => (
              <li key={domain.id}>{domain.name}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-paper/50">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>enterprise@accredian-clone.example</li>
            <li>+91 98765 43210</li>
            <li>Bengaluru, India</li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-paper/10 py-6">
        <Container className="flex flex-col items-center justify-between gap-3 text-xs text-paper/50 md:flex-row">
          <p>
            &copy; {new Date().getFullYear()} Accredian Enterprise Clone.
            Built for a technical assignment, not affiliated with Accredian.
          </p>
          <div className="flex gap-6">
            <a href="#top" className="hover:text-paper">
              Back to top
            </a>
          </div>
        </Container>
      </div>
    </footer>
  );
}
