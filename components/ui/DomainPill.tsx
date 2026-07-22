import type { DomainItem } from "@/types";

interface DomainPillProps {
  domain: DomainItem;
}

export function DomainPill({ domain }: DomainPillProps) {
  return (
    <span className="inline-flex shrink-0 items-center rounded-full border border-ink/15 bg-paper px-5 py-2.5 text-sm font-medium text-ink whitespace-nowrap transition-colors duration-200 hover:border-amber hover:bg-amber/10">
      {domain.name}
    </span>
  );
}
