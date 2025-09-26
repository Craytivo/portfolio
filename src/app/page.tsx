"use client";

import Hero from "@/components/Hero";
import FeaturedProjects from "@/components/FeaturedProjects";
import { CheckCircle, Zap, TrendingUp } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import Badge from "@/components/ui/Badge";
import BackgroundBlobs from "@/components/ui/BackgroundBlobs";

export default function Home() {
  useScrollAnimation();

  return (
  <main className="relative bg-gradient-to-br from-brand/20 via-neutral-surface to-brand/15">
  {/* Decorative Background Blurs (subtle to protect LCP) */}
  <BackgroundBlobs variant="subtle" />

      <div className="relative">
        <Hero />
        
        {/* Benefits Section */}
        <section className="py-20 px-6 max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="accent" className="mb-6 scroll-animate">
              💰 Why Choose Craytivo
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy mb-6 scroll-animate">
              The Results You Can Expect
            </h2>
            <p className="text-lg text-neutral-text max-w-2xl mx-auto leading-relaxed scroll-animate">
              Our proven process doesn't just build websites — we create digital assets that grow your business and deliver measurable ROI.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="bg-neutral-surface/80 backdrop-blur-sm border border-neutral-light rounded-xl p-8 text-center shadow-sm scroll-animate">
              <div className="w-16 h-16 bg-brand/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-8 h-8 text-brand" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-navy mb-4">
                Increase Conversions by 40%+
              </h3>
              <p className="text-neutral-text leading-relaxed">
                Our conversion-optimized designs and strategic user experience turn more visitors into paying customers, boosting your bottom line.
              </p>
            </div>

            <div className="bg-neutral-surface/80 backdrop-blur-sm border border-neutral-light rounded-xl p-8 text-center shadow-sm scroll-animate">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap className="w-8 h-8 text-navy" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-navy mb-4">
                Lightning-Fast Load Times
              </h3>
              <p className="text-neutral-text leading-relaxed">
                Sites that load in under 2 seconds keep visitors engaged and rank higher on Google, driving more organic traffic to your business.
              </p>
            </div>

            <div className="bg-neutral-surface/80 backdrop-blur-sm border border-neutral-light rounded-xl p-8 text-center shadow-sm scroll-animate">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-8 h-8 text-navy" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-navy mb-4">
                Mobile-First & SEO Ready
              </h3>
              <p className="text-neutral-text leading-relaxed">
                Built for mobile users and search engines from day one, ensuring maximum visibility and accessibility across all devices.
              </p>
            </div>
          </div>
        </section>
        
        <div className="scroll-animate">
          <FeaturedProjects limit={3} />
        </div>
      </div>
    </main>
  );
}
