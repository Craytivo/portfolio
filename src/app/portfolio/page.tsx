"use client";

import { projects } from "@/data/projects";
import Link from "next/link";
import Image from "next/image";
import BrowserFrame from "@/components/ui/BrowserFrame";
import { Search, Palette, Rocket } from "lucide-react";
import ProcessStep from "@/components/ui/ProcessStep";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import SectionHeader from "@/components/ui/SectionHeader";
import StatPill from "@/components/ui/StatPill";
import TechTag from "@/components/ui/TechTag";
import BackgroundBlobs from "@/components/ui/BackgroundBlobs";

export default function PortfolioPage() {
  useScrollAnimation();
  
  // sort by newest first
  const sortedProjects = [...projects].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  const featuredProject = sortedProjects[0];
  const otherProjects = sortedProjects.slice(1);

  return (
  <main className="relative bg-gradient-to-br from-brand/20 via-neutral-surface to-brand/15">
  {/* Decorative Background Blurs */}
  <BackgroundBlobs variant="portfolio" />

      <div className="relative">
        {/* Hero Section */}
        <section className="pt-32 pb-16">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <SectionHeader
              eyebrow="✨ Our Work"
              title={
                <>
                  Our Creative
                  <span className="bg-gradient-to-r from-brand to-brand/70 bg-clip-text text-transparent"> Portfolio</span>
                </>
              }
              titleAs="h1"
              align="center"
              spacing="md"
              className="scroll-animate"
              description="Explore a curated collection of our finest work — from stunning business websites to powerful digital solutions. Each project showcases our commitment to exceptional design, performance, and measurable results."
            />
            <div className="grid md:grid-cols-3 gap-4 max-w-2xl mx-auto scroll-animate">
              <div className="flex justify-center"><StatPill value="30+" label="satisfied clients" /></div>
              <div className="flex justify-center"><StatPill value="A+" label="performance grade" /></div>
              <div className="flex justify-center"><StatPill value="ROI" label="measurable results" /></div>
            </div>
          </div>
        </section>

        {/* Featured Project */}
        {featuredProject && (
          <section className="py-20 px-6 max-w-6xl mx-auto">
            <SectionHeader
              eyebrow="🌟 Latest Project"
              eyebrowVariant="accent"
              title="Featured Project"
              align="center"
              spacing="sm"
              className="text-center mb-12 scroll-animate"
            />
            <div className="grid gap-10 lg:grid-cols-2 items-center">
              <div className="relative w-full mx-auto rounded-2xl border border-neutral-light bg-neutral-surface shadow-xl overflow-hidden scroll-animate scroll-animate-left">
                <BrowserFrame className="w-full mx-auto" imageProps={{
                  src: featuredProject.desktopImage,
                  alt: `${featuredProject.title} Desktop`,
                  width: 900,
                  height: 600,
                  sizes: "(max-width: 1024px) 100vw, 50vw",
                }} />
              </div>
              <div className="space-y-6 scroll-animate scroll-animate-right scroll-animate-delay-200">
                <span className="inline-block text-xs uppercase tracking-wide font-semibold text-navy">Most Recent Project</span>
                <h3 className="text-3xl font-heading font-bold text-navy">{featuredProject.title}</h3>
                <p className="text-neutral-text leading-relaxed">{featuredProject.description}</p>
                {featuredProject.stack && (
                  <div className="flex flex-wrap gap-2">
                    {featuredProject.stack.map((tech, i) => (
                      <TechTag key={tech} color={i % 2 === 0 ? "brand" : "accent"}>{tech}</TechTag>
                    ))}
                  </div>
                )}
                <div className="flex flex-wrap gap-4">
                  <Link href={featuredProject.link} className="px-6 py-3 bg-neutral-light text-neutral-dark rounded-md font-medium hover:bg-brand hover:text-neutral-contrast transition">View Case Study</Link>
                  {featuredProject.ctaUrl && (
                    <a href={featuredProject.ctaUrl} target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-brand text-neutral-contrast rounded-md font-medium shadow-md hover:bg-navy transition">{featuredProject.ctaLabel}</a>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Process Section */}
        <section className="py-20 px-6 max-w-6xl mx-auto">
          <SectionHeader
            eyebrow="🎯 Our Approach"
            eyebrowVariant="brand"
            title="How We Work"
            align="center"
            spacing="md"
            className="text-center mb-16 scroll-animate"
            description={
              "Every project is built on a foundation of strategy, design, and execution. We keep our process simple and transparent to deliver websites that perform."
            }
          />

          <div className="grid gap-8 md:grid-cols-3">
            <ProcessStep
              className="scroll-animate"
              step={1}
              icon={Search}
              title="Discovery"
              description="We start by understanding your brand, goals, and audience to shape the direction of the project."
              color="brand"
            />
            <ProcessStep
              className="scroll-animate scroll-animate-delay-100"
              step={2}
              icon={Palette}
              title="Design & Build"
              description="Our team designs and develops a fast, modern website tailored to your needs with a focus on performance."
              color="accent"
            />
            <ProcessStep
              className="scroll-animate scroll-animate-delay-200"
              step={3}
              icon={Rocket}
              title="Launch & Support"
              description="After launch, we provide support and optimization so your site stays fresh, secure, and effective."
              color="brand"
            />
          </div>
        </section>

        {/* Portfolio Grid */}
        <section className="py-20 px-6 max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="💼 All Projects"
            eyebrowVariant="accent"
            title="More Projects"
            align="center"
            spacing="md"
            className="text-center mb-16 scroll-animate scroll-animate-delay-100"
          />
          {otherProjects.length === 0 ? (
            <div className="text-center max-w-xl mx-auto p-10 border border-neutral-light rounded-2xl bg-neutral-surface shadow-sm">
              <p className="text-neutral-text mb-6">No additional projects to show yet. Want to be the next success story?</p>
              <Link href="/contact" className="inline-block px-6 py-3 rounded-lg bg-brand text-neutral-contrast font-medium shadow hover:bg-navy transition">
                Start Your Project
              </Link>
            </div>
          ) : (
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {otherProjects.map((project, index) => (
              <div
                key={project.id}
                className={`group flex flex-col rounded-2xl overflow-hidden border-2 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 backdrop-blur-sm scroll-animate scroll-animate-scale ${
                  `scroll-animate-delay-${Math.min((index + 1) * 100, 600)}`
                } ${
                  index % 3 === 0
                    ? "border-brand/20 bg-gradient-to-br from-brand/5 to-brand/10"
                    : index % 3 === 1
                    ? "border-accent/20 bg-gradient-to-br from-accent/5 to-accent/10"
                    : "border-navy/20 bg-gradient-to-br from-navy/5 to-navy/10"
                }`}
              >
                <div className="relative w-full h-56 overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-t opacity-0 group-hover:opacity-20 transition-opacity duration-300 ${
                    index % 3 === 0
                      ? "from-brand/40 to-brand/10"
                      : index % 3 === 1
                      ? "from-accent/40 to-accent/10"
                      : "from-navy/40 to-navy/10"
                  }`}></div>
                  <Image
                    src={project.desktopImage}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div>
                    <h2 className={`text-xl font-heading font-semibold transition-colors duration-300 ${
                      index % 3 === 0
                        ? "text-navy group-hover:text-brand"
                        : index % 3 === 1
                        ? "text-navy group-hover:text-brand"
                        : "text-navy group-hover:text-navy"
                    }`}>
                      {project.title}
                    </h2>
                    <p className="mt-2 text-sm text-neutral-text line-clamp-3 h-20">
                      {project.description}
                    </p>
                    <p className={"mt-3 text-xs font-medium text-neutral-dark"}>
                      {new Date(project.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                      })}
                    </p>
                  </div>
                  <div className="mt-auto pt-4 flex gap-3">
                    <Link
                      href={project.link}
                      className={`flex-1 text-center px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:scale-105 shadow-md ${
                        index % 3 === 0
                          ? "bg-gradient-to-r from-brand/10 to-brand/5 border-2 border-brand/20 text-neutral-dark hover:from-brand hover:to-brand/80 hover:text-neutral-contrast"
                          : index % 3 === 1
                          ? "bg-gradient-to-r from-accent/10 to-accent/5 border-2 border-accent/20 text-neutral-dark hover:from-accent hover:to-accent/80 hover:text-neutral-contrast"
                          : "bg-gradient-to-r from-navy/10 to-navy/5 border-2 border-navy/20 text-neutral-dark hover:from-navy hover:to-navy/80 hover:text-neutral-contrast"
                      }`}
                    >
                      View Case Study
                    </Link>
                    {project.ctaUrl && (
                      <a
                        href={project.ctaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex-1 text-center px-4 py-2 rounded-lg text-sm font-medium text-neutral-contrast shadow-lg hover:scale-105 transition-all duration-300 ${
                          index % 3 === 0
                            ? "bg-gradient-to-r from-brand to-brand/70 hover:shadow-xl"
                            : index % 3 === 1
                            ? "bg-gradient-to-r from-accent to-accent/70 hover:shadow-xl"
                            : "bg-gradient-to-r from-navy to-navy/70 hover:shadow-xl"
                        }`}
                      >
                        {project.ctaLabel}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
