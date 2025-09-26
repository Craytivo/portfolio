"use client";

import {
  Globe,
  Search,
  Palette,
  ShoppingCart,
  Database,
  Headphones,
} from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import Badge from "@/components/ui/Badge";
import SectionHeader from "@/components/ui/SectionHeader";
import ServiceCard from "@/components/ui/ServiceCard";
import StatPill from "@/components/ui/StatPill";
import InfoCard from "@/components/ui/InfoCard";
import CTASection from "@/components/ui/CTASection";
import BackgroundBlobs from "@/components/ui/BackgroundBlobs";

export default function AboutPage() {
  useScrollAnimation();

  return (
  <main className="relative bg-gradient-to-br from-brand/20 via-neutral-surface to-brand/15">
  {/* Decorative Background Blurs */}
  <BackgroundBlobs variant="about" />

      <div className="relative">
        {/* Hero Section */}
        <section className="pt-32 pb-16">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <SectionHeader
              eyebrow="About Us"
              title={
                <>
                  We Are{" "}
                  <span className="bg-gradient-to-r from-brand to-brand/60 bg-clip-text text-transparent">Craytivo</span>
                </>
              }
              titleAs="h1"
              align="center"
              spacing="md"
              className="scroll-animate"
              titleClassName=""
              descriptionClassName="text-xl font-body max-w-3xl"
              description="A modern web development studio passionate about crafting exceptional digital experiences. We help ambitious businesses stand out online with lightning-fast, beautifully designed websites that drive real results."
            />

            <div className="grid md:grid-cols-3 gap-4 max-w-2xl mx-auto mb-8 scroll-animate">
              <div className="flex justify-center"><StatPill value="30+" label="happy clients" /></div>
              <div className="flex justify-center"><StatPill value="100%" label="satisfaction rate" /></div>
              <div className="flex justify-center"><StatPill value="3+" label="years experience" /></div>
            </div>

            <div className="flex flex-wrap justify-center gap-4 scroll-animate">
              <a
                href="/portfolio"
                className="bg-gradient-to-r from-brand to-brand/60 text-neutral-contrast px-8 py-3 rounded-full font-medium shadow-md hover:opacity-90 transition"
              >
                View Our Work
              </a>
              <a
                href="/contact"
                className="border border-neutral-light bg-neutral-surface px-8 py-3 rounded-full font-medium text-neutral-dark hover:text-brand hover:border-brand transition"
              >
                Let's Talk
              </a>
            </div>
          </div>
        </section>

        {/* Mission Statement */}
        <section className="py-20 px-6 max-w-5xl mx-auto">
          <div className="bg-neutral-surface/80 backdrop-blur-sm border border-neutral-light rounded-2xl p-8 md:p-12 text-center shadow-sm scroll-animate">
            <SectionHeader
              eyebrow="Our Mission"
              eyebrowVariant="brand"
              title="Transforming Ideas Into Digital Success"
              titleAs="h2"
              align="center"
              spacing="sm"
              description="We believe every business deserves a website that not only looks incredible but performs exceptionally. Our mission is to bridge the gap between stunning design and powerful functionality, creating digital experiences that captivate users and drive meaningful business growth."
            />
          </div>
        </section>

        {/* Values */}
        <section className="py-20 px-6 max-w-6xl mx-auto">
          <SectionHeader
            eyebrow="Our Values"
            eyebrowVariant="accent"
            title="What Drives Us"
            align="center"
            spacing="md"
            className="text-center mb-16 scroll-animate"
            description="These core principles guide everything we do, from initial consultation to final launch and beyond."
          />

          <div className="grid gap-8 md:grid-cols-3">
            <InfoCard
              className="scroll-animate"
              color="brand"
              title="Speed with Quality"
              description="We deliver projects quickly while maintaining the highest standards of design and development  helping you launch and grow without unnecessary delays."
            />
            <InfoCard
              className="scroll-animate scroll-animate-delay-100"
              color="accent"
              title="Creativity with Purpose"
              description="Every design decision serves a purpose. We create visually stunning experiences that align perfectly with your brand identity and business objectives."
            />
            <InfoCard
              className="scroll-animate scroll-animate-delay-200"
              color="accent"
              title="Partnership Approach"
              description="We're not just service providers  we're your digital partners. We collaborate closely to ensure every project exceeds expectations and creates lasting impact."
            />
          </div>
        </section>

        {/* What We Do */}
        <section className="py-20 px-6 max-w-6xl mx-auto">
          <SectionHeader
            eyebrow="Our Services"
            eyebrowVariant="brand"
            title="What We Do Best"
            align="center"
            spacing="md"
            className="text-center mb-16 scroll-animate"
            description="From concept to launch, we provide comprehensive digital solutions that help your business thrive online."
          />

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* row 1 */}
            <ServiceCard
              className="scroll-animate"
              icon={Globe}
              title="Web Development"
              description="Custom, responsive websites built with cutting-edge technologies like Next.js and Tailwind CSS  engineered for speed, scalability, and exceptional user experiences."
              color="brand"
            />
            <ServiceCard
              className="scroll-animate scroll-animate-delay-100"
              icon={Search}
              title="SEO & Performance"
              description="From technical SEO to Google Lighthouse optimization, we ensure your website ranks higher, loads faster, and stays competitive in search results."
              color="accent"
            />
            <ServiceCard
              className="scroll-animate scroll-animate-delay-200"
              icon={Palette}
              title="Branding & Strategy"
              description="More than just visuals  we craft comprehensive digital strategies and design systems that strengthen your brand and deeply engage your target audience."
              color="accent"
            />
            {/* row 2 */}
            <ServiceCard
              className="scroll-animate scroll-animate-delay-300"
              icon={ShoppingCart}
              title="E-Commerce Solutions"
              description="Complete online stores designed for maximum conversion, built on platforms like Shopify or custom headless setups with seamless, secure checkout flows."
              color="brand"
            />
            <ServiceCard
              className="scroll-animate scroll-animate-delay-400"
              icon={Database}
              title="CMS Integration"
              description="Flexible, user-friendly content management systems using modern tools like Sanity, Supabase, or WordPress  giving you complete control without complexity."
              color="accent"
            />
            <ServiceCard
              className="scroll-animate scroll-animate-delay-500"
              icon={Headphones}
              title="Ongoing Support"
              description="From regular maintenance to feature upgrades and security updates, we provide comprehensive long-term support to keep your digital presence thriving."
              color="accent"
            />
          </div>
        </section>

        {/* CTA Section */}
        <CTASection
          eyebrow="Ready to Start?"
          title="Let's Build Something Amazing Together"
          description="Whether it's a brand new website, a complete redesign, or a custom web application, Craytivo is here to transform your digital vision into reality. Let's create something extraordinary."
          primary={{ href: "/contact", label: "Start Your Project" }}
          secondary={{ href: "/portfolio", label: "View Our Work" }}
          className="scroll-animate"
        />
      </div>
    </main>
  );
}
