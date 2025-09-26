"use client";

import { cn } from "@/lib/utils";
import Badge from "@/components/ui/Badge";

type Action = { href: string; label: string; variant?: "primary" | "secondary" };

export type CTASectionProps = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  primary?: Action;
  secondary?: Action;
  className?: string;
};

export default function CTASection({ eyebrow, title, description, primary, secondary, className }: CTASectionProps) {
  return (
    <section className={cn("py-20 px-6 max-w-5xl mx-auto", className)}>
  <div className="bg-gradient-to-r from-brand to-brand/70 rounded-2xl p-8 md:p-12 text-center shadow-xl text-neutral-contrast">
        {eyebrow && (
          <Badge variant="inverted" className="mb-6">{eyebrow}</Badge>
        )}
        <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-6">{title}</h2>
        {description && (
          <p className="text-lg font-body mb-8 max-w-2xl mx-auto leading-relaxed opacity-90">{description}</p>
        )}
        <div className="flex flex-wrap justify-center gap-4">
          {primary && (
            <a href={primary.href} className="bg-neutral-contrast text-brand px-8 py-3 rounded-full font-semibold shadow-md hover:scale-105 transition">
              {primary.label}
            </a>
          )}
          {secondary && (
            <a href={secondary.href} className="border border-neutral-contrast/30 bg-neutral-contrast/10 text-neutral-contrast px-8 py-3 rounded-full font-semibold hover:bg-neutral-contrast/20 transition">
              {secondary.label}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
