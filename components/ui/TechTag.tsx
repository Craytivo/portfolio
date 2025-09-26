"use client";

import { cn } from "@/lib/utils";

type Size = "sm" | "md";
type Color = "neutral" | "brand" | "accent";

export type TechTagProps = {
  children: React.ReactNode;
  size?: Size;
  color?: Color;
  className?: string;
};

const sizeMap: Record<Size, string> = {
  sm: "px-2.5 py-0.5 text-[11px]",
  md: "px-3 py-1 text-xs",
};

const colorMap: Record<Color, string> = {
  neutral: "border-neutral-light text-neutral-dark",
  brand: "border-brand/30 text-brand",
  accent: "border-accent/30 text-navy",
};

export default function TechTag({ children, size = "md", color = "neutral", className }: TechTagProps) {
  return (
    <span
      className={cn(
  "inline-flex items-center rounded-full bg-neutral-surface/80 border shadow-sm",
        sizeMap[size],
        colorMap[color],
        className
      )}
    >
      {children}
    </span>
  );
}
