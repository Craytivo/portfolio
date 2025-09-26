"use client";

import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

type Color = "brand" | "accent" | "neutral";

export type ProcessStepProps = {
  step?: number | string;
  icon?: LucideIcon;
  title: string;
  description: string;
  color?: Color;
  compact?: boolean;
  className?: string;
};

const colorMap: Record<Color, { ring: string; dot: string; icon: string }> = {
  brand: {
    ring: "ring-brand/20",
    dot: "bg-brand",
    icon: "text-brand",
  },
  accent: {
    ring: "ring-accent/20",
    dot: "bg-accent",
    icon: "text-navy",
  },
  neutral: {
    ring: "ring-neutral-light",
    dot: "bg-neutral-dark/50",
    icon: "text-neutral-dark/70",
  },
};

export default function ProcessStep({
  step,
  icon: Icon,
  title,
  description,
  color = "neutral",
  compact = false,
  className,
}: ProcessStepProps) {
  const colors = colorMap[color];
  return (
    <div
      className={cn(
        "p-6 bg-neutral-surface/80 border border-neutral-light rounded-xl shadow-sm",
        !compact && "h-full",
        className
      )}
    >
      <div className="mb-3 flex items-center gap-3">
        <div
          className={cn(
            "w-10 h-10 rounded-full flex items-center justify-center ring-8 bg-neutral-surface",
            colors.ring
          )}
        >
          {Icon ? (
            <Icon className={cn("w-6 h-6", colors.icon)} />
          ) : (
            <span className={cn("w-3 h-3 rounded-full", colors.dot)} />
          )}
        </div>
        {step !== undefined && (
          <span className="text-sm font-semibold text-neutral-dark/70">{step}.</span>
        )}
      </div>
  <h3 className="text-lg font-heading font-semibold text-navy mb-2">{title}</h3>
      <p className="text-neutral-text text-sm leading-relaxed">{description}</p>
    </div>
  );
}
