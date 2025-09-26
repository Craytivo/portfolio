"use client";

import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

type Color = "brand" | "accent" | "neutral";

export type ServiceCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  color?: Color;
  className?: string;
};

const colorMap: Record<Color, { bg: string; icon: string }> = {
  brand: { bg: "bg-brand/10", icon: "text-brand" },
  accent: { bg: "bg-accent/10", icon: "text-navy" },
  
  neutral: { bg: "bg-neutral-light", icon: "text-neutral-dark" },
};

export default function ServiceCard({ icon: Icon, title, description, color = "neutral", className }: ServiceCardProps) {
  const c = colorMap[color];
  return (
    <div className={cn("bg-neutral-surface/80 backdrop-blur-sm border border-neutral-light rounded-xl p-6 shadow-sm", className)}>
      <div className={cn("w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4", c.bg)}>
        <Icon className={cn("w-8 h-8", c.icon)} />
      </div>
      <h4 className="text-lg font-heading font-semibold text-neutral-dark mb-3 text-center">{title}</h4>
      <p className="text-neutral-text leading-relaxed text-center">{description}</p>
    </div>
  );
}
