"use client";

import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

type Size = "sm" | "md" | "lg";

export type StatPillProps = {
  value: string;
  label: string;
  icon?: LucideIcon;
  inverted?: boolean;
  size?: Size;
  className?: string;
};

const sizeMap: Record<Size, { pad: string; value: string; label: string; icon: string }> = {
  sm: { pad: "px-3 py-1", value: "text-sm", label: "text-[11px]", icon: "w-3.5 h-3.5" },
  md: { pad: "px-4 py-1.5", value: "text-base", label: "text-xs", icon: "w-4 h-4" },
  lg: { pad: "px-5 py-2", value: "text-lg", label: "text-sm", icon: "w-5 h-5" },
};

export default function StatPill({ value, label, icon: Icon, inverted = false, size = "md", className }: StatPillProps) {
  const sz = sizeMap[size];
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full border",
        inverted
          ? "border-neutral-contrast/30 bg-neutral-contrast/10 text-neutral-contrast"
          : "border-neutral-light bg-neutral-surface text-neutral-dark",
        sz.pad,
        className
      )}
    >
  {Icon && <Icon className={cn(sz.icon, inverted ? "text-neutral-contrast" : "text-brand")} />}
      <span className={cn("font-semibold", sz.value)}>{value}</span>
      <span className={cn("opacity-70", sz.label)}>{label}</span>
    </div>
  );
}
