"use client";

import FeaturedProject from "@/components/FeaturedProject";
import { projects } from "@/data/projects";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import Badge from "@/components/ui/Badge";

export default function Hero() {
  useScrollAnimation();
  
  // sort by date, newest first
  const latestProject = [...projects].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )[0];

  return (
    <section className="relative pt-24 pb-20">
      <div className="relative mx-auto max-w-7xl px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* LEFT: Premium Hero Content */}
          <div className="space-y-8">
            <Badge className="shadow-lg backdrop-blur-md scroll-animate">
              <div className="w-2 h-2 bg-brand rounded-full animate-pulse"></div>
              Premium Web Development Studio
            </Badge>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-black leading-[1.1] text-navy tracking-tight scroll-animate">
              Websites That Drive
              <br />
              <span className="bg-gradient-to-r from-brand to-brand/70 bg-clip-text text-transparent">
                Real Results
              </span>
            </h1>
            
            <p className="text-xl text-neutral-text leading-relaxed font-light scroll-animate">
              Transform your digital presence with conversion-optimized websites that turn visitors into customers. 
              <span className="text-neutral-dark font-medium"> Guaranteed performance, delivered fast.</span>
            </p>
            
            {/* Premium Stats */}
            <div className="flex flex-wrap gap-4 text-sm scroll-animate">
              <div className="flex items-center gap-2 bg-neutral-surface/60 backdrop-blur-sm px-4 py-2 rounded-full border border-neutral-light shadow-sm">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="text-neutral-dark font-medium">30+ Happy Clients</span>
              </div>
              <div className="flex items-center gap-2 bg-neutral-surface/60 backdrop-blur-sm px-4 py-2 rounded-full border border-neutral-light shadow-sm">
                <div className="w-2 h-2 bg-brand rounded-full"></div>
                <span className="text-neutral-dark font-medium">2-Week Delivery</span>
              </div>
              <div className="flex items-center gap-2 bg-neutral-surface/60 backdrop-blur-sm px-4 py-2 rounded-full border border-neutral-light shadow-sm">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="text-neutral-dark font-medium">100% Satisfaction</span>
              </div>
            </div>
            
            {/* Premium CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 scroll-animate">
              <a
                href="/contact"
                className="group bg-gradient-to-r from-brand to-brand/70 text-neutral-contrast px-8 py-4 rounded-full font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 text-center"
              >
                Start Your Project
              </a>
              <a
                href="/portfolio"
                className="border-2 border-neutral-dark bg-neutral-surface/90 backdrop-blur-md px-8 py-4 rounded-full font-semibold text-neutral-dark hover:bg-neutral-dark hover:text-neutral-contrast transition-all duration-300 text-center"
              >
                View Our Work
              </a>
            </div>
            
            {/* Social Proof */}
              <div className="flex items-center gap-4 pt-6 scroll-animate">
              <div className="flex -space-x-2">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand to-brand/70 border-3 border-neutral-contrast shadow-lg"></div>
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-accent/70 border-3 border-neutral-contrast shadow-lg"></div>
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-navy to-navy/70 border-3 border-neutral-contrast shadow-lg"></div>
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand to-brand/70 border-3 border-neutral-contrast shadow-lg flex items-center justify-center">
                    <span className="text-neutral-contrast font-bold text-sm">+30</span>
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1 mb-1">
                    {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-navy fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-neutral-text">
                  <span className="font-semibold text-neutral-dark">5.0</span> from 30+ client reviews
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: Featured Project Showcase */}
          <div className="relative scroll-animate">
            {latestProject ? (
              <div>
                <div className="text-center mb-6">
                  <Badge variant="accent" className="mb-3">
                    ✨ Latest Success Story
                  </Badge>
                  <h2 className="text-xl font-heading font-bold text-navy">
                    See Our Work in Action
                  </h2>
                </div>
                
                <FeaturedProject
                  id={latestProject.id}
                  title={latestProject.title}
                  description={latestProject.description}
                  link={latestProject.link}
                  desktopImage={latestProject.desktopImage}
                  mobileImage={latestProject.mobileImage}
                />
              </div>
            ) : (
              <div className="bg-neutral-surface/40 backdrop-blur-md border border-neutral-light rounded-3xl p-12 shadow-2xl text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-brand/20 to-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H9m0 0H5m4 0V9a2 2 0 012-2h2a2 2 0 012 2v12M9 7h6" />
                  </svg>
                </div>
                <h3 className="text-xl font-heading font-bold text-navy mb-3">
                  Coming Soon
                </h3>
                <p className="text-neutral-text">
                  Our latest project showcase will be featured here. Stay tuned for amazing work!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
