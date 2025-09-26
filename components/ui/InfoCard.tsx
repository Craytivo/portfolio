"use client";

import { cn } from "@/lib/utils";

type Color = "brand" | "accent" | "neutral";

export type InfoCardProps = {
  title: string;
  description: string;
  color?: Color;
  className?: string;
};

const colorMap: Record<Color, { ring: string; dot: string }> = {
  brand: { ring: "ring-brand/20", dot: "bg-brand" },
  accent: { ring: "ring-accent/20", dot: "bg-accent" },
  neutral: { ring: "ring-neutral-light", dot: "bg-neutral-dark/50" },
};

export default function InfoCard({ title, description, color = "neutral", className }: InfoCardProps) {
  const c = colorMap[color];
  return (
  <div className={cn("bg-neutral-surface/80 backdrop-blur-sm border border-neutral-light rounded-xl p-6 text-center shadow-sm", className)}>
  <div className={cn("w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 ring-8 bg-neutral-surface", c.ring)}>
        <div className={cn("w-6 h-6 rounded-full", c.dot)} />
      </div>
  <h3 className="text-xl font-heading font-semibold text-navy mb-3">{title}</h3>
      <p className="text-neutral-text leading-relaxed">{description}</p>
    </div>
  );
}
