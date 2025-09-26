"use client";

import { Check, X, Minus, Pencil, Settings, TrendingUp, type LucideIcon } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import SectionHeader from "@/components/ui/SectionHeader";
import Badge from "@/components/ui/Badge";
import BackgroundBlobs from "@/components/ui/BackgroundBlobs";
import CTASection from "@/components/ui/CTASection";

type Tier = {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  highlight?: boolean;
  cta: { href: string; label: string };
  color?: "brand" | "accent" | "navy";
};

const tiers: Tier[] = [
  {
    name: "Launch",
    price: "$500",
    period: "one-time",
    description: "Great for a simple landing page or a quick MVP.",
    features: [
      "Single page",
      "Responsive design",
      "Basic SEO setup",
      "Contact form",
    ],
    cta: { href: "/contact", label: "Get Started" },
    color: "brand",
  },
  {
    name: "Starter",
    price: "$1,500",
    period: "one-time",
    description: "Small sites that need polish and a solid foundation.",
    features: [
      "Up to 5 pages",
      "Custom sections",
      "SEO basics + analytics",
      "1 round of revisions",
    ],
    cta: { href: "/contact", label: "Start a Project" },
    color: "accent",
  },
  {
    name: "Business",
    price: "$3,000",
    period: "one-time",
    description: "For growing brands focused on performance and conversions.",
    features: [
      "Up to 10 pages",
      "CMS or blog setup",
      "Enhanced SEO setup",
      "Performance optimization",
      "2 rounds of revisions",
      "Basic integrations",
    ],
    highlight: true,
    cta: { href: "/contact", label: "Book a Discovery Call" },
  color: "navy",
  },
  {
    name: "Pro",
    price: "Custom",
    period: "quote",
    description: "E‑commerce, headless, or complex integrations and workflows.",
    features: [
      "Unlimited pages",
      "Advanced integrations",
      "Headless CMS / e‑commerce",
      "A/B testing setup",
      "Performance SLAs",
      "Ongoing support options",
    ],
    cta: { href: "/contact", label: "Request a Quote" },
    color: "brand",
  },
];

type Addon = {
  name: string;
  price: string;
  description: string;
  category: "content" | "technical" | "marketing";
  icon: LucideIcon;
};

const addons: Addon[] = [
  {
    name: "Extra Page",
    price: "From $150 per page",
    description: "Add more pages as your content grows without a full redesign.",
    category: "content",
    icon: Pencil,
  },
  {
    name: "Copywriting",
    price: "From $300 per page",
    description: "Conversion‑focused copy tailored to your brand voice and audience.",
    category: "content",
    icon: Pencil,
  },
  {
    name: "Brand Kit / Style Guide",
    price: "From $600",
    description: "Foundational typography, colors, and components to keep things consistent.",
    category: "content",
    icon: Pencil,
  },
  {
    name: "CMS Setup + Training",
    price: "From $400",
    description: "Publish content confidently with an editor‑friendly workflow.",
    category: "technical",
    icon: Settings,
  },
  {
    name: "E‑commerce (Basic)",
    price: "From $1,200",
    description: "Catalog, cart, and checkout with the essentials to start selling.",
    category: "technical",
    icon: Settings,
  },
  {
    name: "Advanced SEO Setup",
    price: "From $500",
    description: "Structured data, sitemap tuning, redirects, and metadata at scale.",
    category: "marketing",
    icon: TrendingUp,
  },
  {
    name: "Analytics + Event Tracking",
    price: "From $250",
    description: "Track key conversions and user flows with GA4 / privacy‑friendly tools.",
    category: "marketing",
    icon: TrendingUp,
  },
  {
    name: "Maintenance & Support",
    price: "$99/mo",
    description: "Updates, monitoring, and priority assistance to keep things smooth.",
    category: "technical",
    icon: Settings,
  },
];

export default function PricingPage() {
  useScrollAnimation();

  return (
  <main className="relative bg-gradient-to-br from-brand/20 via-neutral-surface to-brand/15">
      <BackgroundBlobs variant="default" />

      <div className="relative">
        {/* Hero */}
        <section className="pt-32 pb-10 px-6">
          <div className="mx-auto max-w-4xl text-center">
            <SectionHeader
              eyebrow="💳 Transparent Pricing"
              title="Choose the Right Plan for Your Goals"
              description="Whether you're launching something new or leveling up an existing site, we have a package to match your scope and timeline."
              align="center"
              titleAs="h1"
              spacing="md"
              className="scroll-animate"
              descriptionClassName="max-w-3xl mx-auto"
            />
          </div>
        </section>

        {/* Tiers */}
        <section className="pb-20 px-6">
          <div className="mx-auto max-w-6xl grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {tiers.map((tier, idx) => (
              <div
                key={tier.name}
                className={`scroll-animate rounded-2xl border shadow-sm backdrop-blur-sm p-6 flex flex-col ${
                  tier.highlight
                    ? "bg-gradient-to-br from-accent/5 to-accent/10 ring-2 ring-accent/40"
                    : "bg-neutral-surface/80 border-neutral-light"
                }`}
              >
                <div className="mb-4">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-xl font-heading font-bold text-navy flex-1 min-w-0 truncate">{tier.name}</h3>
                    <span
                      className={`inline-flex items-center gap-1 text-sm font-semibold rounded-full px-3 py-1 whitespace-nowrap flex-shrink-0 leading-none ${
                        tier.color === "brand"
                          ? "bg-brand/10 text-brand"
                          : tier.color === "accent"
                          ? "bg-accent/10 text-accent"
                          : "bg-navy/10 text-navy"
                      }`}
                    >
                      {tier.price === "Custom" ? "Custom" : `From ${tier.price}`}
                    </span>
                  </div>
                  {tier.highlight && (
                    <div className="mt-1">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-navy bg-accent/10 rounded-full px-2.5 py-1 whitespace-nowrap leading-none">
                        Most Popular
                      </span>
                    </div>
                  )}
                  {tier.period && (
                    <div className="mt-1 text-xs text-neutral-text">{tier.period}</div>
                  )}
                  <p className="text-neutral-text text-sm mt-2">{tier.description}</p>
                </div>

                <ul className="space-y-3 mb-6">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full ${
                          tier.color === "brand"
                            ? "bg-brand/10 text-brand"
                            : tier.color === "accent"
                            ? "bg-accent/10 text-navy"
                            : "bg-navy/10 text-navy"
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-sm text-neutral-dark">{feat}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={tier.cta.href}
                  className={`mt-auto inline-block text-center rounded-xl px-5 py-3 font-semibold transition shadow-sm border ${
                    tier.color === "brand"
                      ? "bg-brand text-neutral-contrast border-brand hover:opacity-90"
                      : tier.color === "accent"
                      ? "bg-accent text-neutral-contrast border-accent hover:opacity-90"
                      : "bg-navy text-neutral-contrast border-navy hover:opacity-90"
                  }`}
                >
                  {tier.cta.label}
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Feature Comparison */}
        <section className="pb-20 px-6">
          <div className="mx-auto max-w-6xl">
            <SectionHeader
              eyebrow="📊 Side‑by‑Side"
              eyebrowVariant="brand"
              title="Compare What’s Included"
              description="A quick glance at the essentials across each plan. We can tailor specifics during scoping."
              align="center"
              spacing="md"
              className="scroll-animate"
              descriptionClassName="max-w-3xl mx-auto"
            />

            {/* Data model */}
            {/* Note: Keep rows concise for readability; expand as needed. */}
            <div className="relative overflow-x-auto rounded-xl border border-neutral-light bg-neutral-surface md:bg-neutral-surface/80 backdrop-blur-sm shadow-sm scroll-animate">
              <table className="min-w-full text-sm">
                <thead className="bg-neutral-light/60 text-neutral-dark">
                  <tr>
                    <th className="text-left font-semibold p-4 sticky left-0 z-20 bg-neutral-light md:bg-neutral-light/60 border-r border-neutral-light">Feature</th>
                    {tiers.map((t) => (
                      <th key={t.name} className="text-left font-semibold p-4">
                        <div className="flex items-center gap-2">
                          <span className="font-heading">{t.name}</span>
                          <span className={`inline-flex items-center gap-1 text-xs font-semibold rounded-full px-2.5 py-0.5 whitespace-nowrap leading-none ${
                            t.color === "brand"
                              ? "bg-brand/10 text-brand"
                              : t.color === "accent"
                              ? "bg-accent/10 text-navy"
                              : "bg-navy/10 text-navy"
                          }`}>
                            {t.price === "Custom" ? "Custom" : `From ${t.price}`}
                          </span>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-light">
                  {( [ 
                    { key: "pages", label: "Pages Included", values: ["1", "Up to 5", "Up to 10", "Unlimited"] },
                    { key: "seo", label: "SEO Setup", values: ["Basic", "Basics + Analytics", "Enhanced", "Advanced"] },
                    { key: "cms", label: "CMS / Blog", values: ["—", "Optional", "Included", "Headless"] },
                    { key: "perf", label: "Performance Optimization", values: ["—", "Standard", "Advanced", "Enterprise"] },
                    { key: "revisions", label: "Revisions", values: ["—", "1 round", "2 rounds", "Unlimited"] },
                    { key: "integrations", label: "Integrations", values: ["—", "—", "Basic", "Advanced"] },
                    { key: "support", label: "Support Options", values: ["Email", "Email", "Email + Calls", "Priority SLA"] },
                  ] as const).map((row) => (
                    <tr key={row.key} className="odd:bg-neutral-light md:odd:bg-neutral-light/20">
                      <td className="p-4 text-neutral-dark font-medium sticky left-0 z-10 bg-neutral-surface md:bg-inherit border-r border-neutral-light">{row.label}</td>
                      {row.values.map((val, i) => {
                        const raw = String(val);
                        const isDash = raw === "—" || raw.toLowerCase() === "none";
                        const isOptional = raw.toLowerCase().includes("optional");
                        const isIncluded = !isDash && !isOptional; // treat any text as included
                        return (
                          <td key={i} className="p-4">
                            <div className="flex items-center gap-2 text-neutral-dark">
                              <span
                                className={`inline-flex items-center justify-center w-5 h-5 rounded-full flex-shrink-0 ${
                                  isIncluded
                                    ? "bg-accent/10 text-navy"
                                    : isOptional
                                    ? "bg-accent/10 text-navy"
                                    : "bg-danger/10 text-danger"
                                }`}
                                role="img"
                                aria-label={isIncluded ? "Included" : isOptional ? "Optional" : "Not included"}
                                title={isIncluded ? "Included" : isOptional ? "Optional" : "Not included"}
                              >
                                {isIncluded ? (
                                  <Check className="w-3.5 h-3.5" />
                                ) : isOptional ? (
                                  <Minus className="w-3.5 h-3.5" />
                                ) : (
                                  <X className="w-3.5 h-3.5" />
                                )}
                              </span>
                              <span className="text-neutral-text">{raw}</span>
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Add-ons */}
        <section className="pb-16 px-6">
          <div className="mx-auto max-w-6xl">
            <SectionHeader
              eyebrow="🧩 Optional Add‑ons"
              eyebrowVariant="accent"
              title="Enhance Your Build"
              description="Mix and match extras to meet your goals without over‑buying. Everything is modular and can be added later."
              align="center"
              spacing="md"
              className="scroll-animate"
              descriptionClassName="max-w-3xl mx-auto"
            />

            {([
              { key: "content" as const, label: "Content", color: "brand" as const, Icon: Pencil },
              { key: "technical" as const, label: "Technical", color: "accent" as const, Icon: Settings },
              { key: "marketing" as const, label: "Marketing", color: "navy" as const, Icon: TrendingUp },
            ]).map((group) => {
              const items = addons.filter((a) => a.category === group.key);
              if (items.length === 0) return null;
              return (
                <div key={group.key} className="mb-10 scroll-animate">
                  <div className="flex items-center gap-2 mb-4">
                    <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full ${
                      group.color === "brand"
                        ? "bg-brand/10 text-brand"
                        : group.color === "accent"
                        ? "bg-accent/10 text-navy"
                        : "bg-navy/10 text-navy"
                    }`}>
                      <group.Icon className="w-3.5 h-3.5" />
                    </span>
                    <h4 className="text-sm font-semibold text-navy tracking-wide uppercase">{group.label}</h4>
                  </div>
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {items.map((a) => (
                      <div key={a.name} className="rounded-2xl border border-neutral-light bg-neutral-surface/80 backdrop-blur-sm p-6 shadow-sm">
                        <dl aria-label={`${a.name} add-on`}>
                          <div className="flex items-center justify-between gap-3 mb-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full ${
                                a.category === "content"
                                  ? "bg-brand/10 text-brand"
                                  : a.category === "technical"
                                  ? "bg-accent/10 text-navy"
                                  : "bg-navy/10 text-navy"
                              }`}>
                                <a.icon className="w-4 h-4" />
                              </span>
                              <dt className="text-lg font-heading font-semibold text-navy truncate">{a.name}</dt>
                            </div>
                            <dd className="inline-flex items-center gap-1 text-sm font-semibold text-navy bg-accent/10 rounded-full px-3 py-1 whitespace-nowrap flex-shrink-0 leading-none">{a.price}</dd>
                          </div>
                          <dd className="text-sm text-neutral-text leading-relaxed">{a.description}</dd>
                        </dl>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* FAQ / CTA */}
        <section className="pb-24 px-6">
          <div className="mx-auto max-w-5xl">
            <CTASection
              eyebrow="Need Something Custom?"
              title="Let’s Tailor a Plan That Fits"
              description="Have specific requirements, integrations, or a phased roadmap? We’ll craft a proposal that matches your goals, budget, and timeline."
              primary={{ href: "/contact", label: "Request a Quote" }}
              secondary={{ href: "/portfolio", label: "View Our Work" }}
              className="scroll-animate"
            />
          </div>
        </section>
      </div>
    </main>
  );
}
