import { Target, Activity, Users, Layers, SlidersHorizontal, type LucideIcon } from "lucide-react";
import type { FeatureItem } from "@/types";

interface FeatureCardProps {
  feature: FeatureItem;
}

const ICON_MAP: Record<FeatureItem["icon"], LucideIcon> = {
  target: Target,
  activity: Activity,
  users: Users,
  layers: Layers,
  sliders: SlidersHorizontal,
};

export function FeatureCard({ feature }: FeatureCardProps) {
  const Icon = ICON_MAP[feature.icon];

  return (
    <div className="group rounded-2xl border border-ink/10 bg-paper p-6 transition-colors duration-200 hover:border-amber/60 hover:bg-mist/60 md:p-7">
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-amber transition-colors duration-200 group-hover:bg-amber group-hover:text-ink">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-semibold text-ink">{feature.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-graphite/75">
        {feature.description}
      </p>
    </div>
  );
}
