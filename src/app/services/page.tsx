"use client";

import { useState } from "react";
import { 
  Globe, Code, Search, TrendingUp, Palette, Settings, 
  Zap, Shield, Users, Smartphone, ShoppingCart, FileText,
  CheckCircle, ArrowRight, Play
} from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import BackgroundBlobs from "@/components/ui/BackgroundBlobs";

interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  features: string[];
  benefits: string[];
  process: string[];
  pricing: {
    starting: string;
    typical: string;
  };
  category: "core" | "technical" | "marketing" | "content";
  popular?: boolean;
}

const services: Service[] = [
  // Core Services
  {
    id: "web-design",
    title: "Custom Web Design",
    subtitle: "Beautiful, conversion-focused websites",
    description: "We create stunning, user-friendly websites that represent your brand perfectly and drive real business results. Every design is custom-built to match your unique goals and audience.",
    icon: Palette,
    features: [
      "Custom responsive design",
      "Mobile-first approach", 
      "Brand-aligned aesthetics",
      "User experience optimization",
      "Accessibility compliance",
      "Cross-browser compatibility"
    ],
    benefits: [
      "Stand out from competitors",
      "Build trust with visitors", 
      "Increase conversion rates",
      "Improve user engagement",
      "Enhance brand perception",
      "Reduce bounce rates"
    ],
    process: [
      "Discovery & research phase",
      "Wireframing & user flow mapping",
      "Visual design concepts",
      "Responsive design system",
      "User testing & refinement",
      "Final design handoff"
    ],
    pricing: {
      starting: "$1,500",
      typical: "$2,500 - $5,000"
    },
    category: "core",
    popular: true
  },
  {
    id: "web-development",
    title: "Web Development",
    subtitle: "Fast, secure, and scalable websites", 
    description: "We build high-performance websites using modern technologies. Your site will be lightning-fast, secure, and built to scale as your business grows.",
    icon: Code,
    features: [
      "Modern tech stack",
      "Performance optimization",
      "Security best practices",
      "Scalable architecture",
      "Clean, maintainable code",
      "Version control & backups"
    ],
    benefits: [
      "Lightning-fast load times",
      "Superior search rankings",
      "Enhanced user experience", 
      "Reduced maintenance costs",
      "Future-proof technology",
      "Reliable performance"
    ],
    process: [
      "Technical planning & architecture",
      "Development environment setup",
      "Frontend & backend development",
      "Performance optimization",
      "Security implementation",
      "Testing & quality assurance"
    ],
    pricing: {
      starting: "$2,000",
      typical: "$3,000 - $8,000"
    },
    category: "core"
  },

  // Technical Services
  {
    id: "cms-setup",
    title: "CMS Setup & Training",
    subtitle: "Take control of your content",
    description: "We set up user-friendly content management systems that let you update your website easily. Includes comprehensive training so you can manage content confidently.",
    icon: Settings,
    features: [
      "User-friendly admin interface",
      "Custom content types",
      "Media management",
      "User role management",
      "Backup & security",
      "Performance optimization"
    ],
    benefits: [
      "Update content anytime",
      "No technical skills required",
      "Reduce ongoing costs",
      "Keep content fresh",
      "Maintain SEO rankings",
      "Scale content easily"
    ],
    process: [
      "CMS platform selection",
      "Custom setup & configuration",
      "Content structure design",
      "Admin interface customization",
      "Live training sessions",
      "Documentation & support"
    ],
    pricing: {
      starting: "$400",
      typical: "$600 - $1,200"
    },
    category: "technical"
  },
  {
    id: "ecommerce",
    title: "E-commerce Development",
    subtitle: "Start selling online successfully",
    description: "Complete e-commerce solutions that make it easy for customers to find and buy your products. From simple catalogs to complex marketplaces.",
    icon: ShoppingCart,
    features: [
      "Product catalog management",
      "Secure payment processing",
      "Inventory management",
      "Order management system",
      "Customer accounts",
      "Mobile-optimized checkout"
    ],
    benefits: [
      "Increase revenue streams",
      "Reach more customers",
      "Automate order processing",
      "Reduce manual work",
      "Scale your business",
      "Track sales analytics"
    ],
    process: [
      "E-commerce platform selection",
      "Store design & development",
      "Payment gateway integration",
      "Product setup & import",
      "Testing & optimization",
      "Launch & training"
    ],
    pricing: {
      starting: "$1,200",
      typical: "$2,500 - $6,000"
    },
    category: "technical"
  },
  {
    id: "performance",
    title: "Performance Optimization",
    subtitle: "Lightning-fast websites that convert",
    description: "We optimize your website for speed, ensuring fast load times that keep visitors engaged and improve your search engine rankings.",
    icon: Zap,
    features: [
      "Speed optimization",
      "Image compression",
      "Code minification",
      "Caching implementation",
      "Database optimization",
      "CDN setup"
    ],
    benefits: [
      "Better user experience",
      "Higher search rankings",
      "Increased conversions",
      "Reduced bounce rates",
      "Lower hosting costs",
      "Mobile performance boost"
    ],
    process: [
      "Performance audit & analysis",
      "Bottleneck identification",
      "Optimization implementation",
      "Speed testing & validation",
      "Monitoring setup",
      "Performance reporting"
    ],
    pricing: {
      starting: "$300",
      typical: "$500 - $1,000"
    },
    category: "technical"
  },

  // Marketing Services
  {
    id: "seo-setup",
    title: "SEO Setup & Optimization",
    subtitle: "Get found on Google",
    description: "Complete SEO setup to help your website rank higher in search results. We handle everything from technical SEO to content optimization.",
    icon: Search,
    features: [
      "Keyword research",
      "On-page optimization",
      "Technical SEO audit",
      "Schema markup",
      "XML sitemap setup",
      "Meta tags optimization"
    ],
    benefits: [
      "Higher search rankings",
      "More organic traffic",
      "Better click-through rates",
      "Increased visibility",
      "Long-term ROI",
      "Competitive advantage"
    ],
    process: [
      "SEO audit & competitor analysis",
      "Keyword research & strategy",
      "Technical SEO implementation",
      "Content optimization",
      "Monitoring setup",
      "Reporting & recommendations"
    ],
    pricing: {
      starting: "$500",
      typical: "$800 - $1,500"
    },
    category: "marketing"
  },
  {
    id: "analytics",
    title: "Analytics & Tracking",
    subtitle: "Understand your website performance",
    description: "Set up comprehensive analytics to track visitor behavior, conversions, and key metrics. Make data-driven decisions to improve your website.",
    icon: TrendingUp,
    features: [
      "Google Analytics 4 setup",
      "Conversion tracking",
      "Event tracking",
      "Custom dashboards",
      "Goal configuration",
      "Privacy compliance"
    ],
    benefits: [
      "Track visitor behavior",
      "Measure conversions",
      "Identify improvement areas",
      "Make data-driven decisions",
      "ROI measurement",
      "Performance insights"
    ],
    process: [
      "Analytics platform setup",
      "Goal & event configuration",
      "Custom tracking implementation",
      "Dashboard creation",
      "Testing & validation",
      "Training & documentation"
    ],
    pricing: {
      starting: "$250",
      typical: "$400 - $800"
    },
    category: "marketing"
  },

  // Content Services
  {
    id: "copywriting",
    title: "Professional Copywriting",
    subtitle: "Words that convert visitors to customers",
    description: "Compelling, conversion-focused copy that speaks directly to your audience and drives action. From headlines to full-page content.",
    icon: FileText,
    features: [
      "Conversion-focused copy",
      "Brand voice development",
      "SEO-optimized content",
      "Call-to-action optimization",
      "Page structure planning",
      "Content strategy"
    ],
    benefits: [
      "Higher conversion rates",
      "Improved user engagement",
      "Better search rankings",
      "Clear brand messaging",
      "Professional credibility",
      "Consistent voice"
    ],
    process: [
      "Brand & audience research",
      "Content strategy development",
      "Copy creation & optimization",
      "Review & refinement",
      "SEO optimization",
      "Final delivery & integration"
    ],
    pricing: {
      starting: "$300",
      typical: "$500 - $1,200"
    },
    category: "content"
  },
  {
    id: "maintenance",
    title: "Maintenance & Support",
    subtitle: "Keep your website running smoothly",
    description: "Ongoing maintenance and support to keep your website secure, updated, and performing at its best. Focus on your business while we handle the technical details.",
    icon: Shield,
    features: [
      "Security monitoring",
      "Software updates",
      "Regular backups",
      "Performance monitoring",
      "Content updates",
      "Technical support"
    ],
    benefits: [
      "Peace of mind",
      "Prevent security issues",
      "Maintain performance",
      "Avoid downtime",
      "Expert support available",
      "Focus on business growth"
    ],
    process: [
      "Initial site audit",
      "Monitoring setup",
      "Regular maintenance tasks",
      "Monthly reports",
      "Issue resolution",
      "Ongoing optimization"
    ],
    pricing: {
      starting: "$99/month",
      typical: "$149 - $299/month"
    },
    category: "technical"
  }
];

const categories = {
  core: { name: "Core Services", icon: Globe, color: "brand" },
  technical: { name: "Technical", icon: Settings, color: "accent" }, 
  marketing: { name: "Marketing", icon: TrendingUp, color: "navy" },
  content: { name: "Content", icon: FileText, color: "brand" }
};

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [expandedService, setExpandedService] = useState<string | null>(null);

  const filteredServices = activeCategory 
    ? services.filter(service => service.category === activeCategory)
    : services;

  return (
    <main className="relative bg-gradient-to-br from-brand/5 via-white to-accent/5 min-h-screen">
      <BackgroundBlobs variant="subtle" />

      <div className="relative">
        {/* Hero Section */}
        <section className="pt-32 pb-16 px-6">
          <div className="mx-auto max-w-5xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-neutral-light bg-neutral-surface px-4 py-2 text-sm font-medium text-brand shadow-sm mb-6">
              <Globe className="w-4 h-4" />
              Our Services
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-neutral-dark mb-6">
              Everything You Need to
              <br />
              <span className="bg-gradient-to-r from-brand to-brand/70 bg-clip-text text-transparent">
                Succeed Online
              </span>
            </h1>
            
            <p className="text-xl text-neutral-text leading-relaxed max-w-3xl mx-auto mb-8">
              From custom web design to ongoing maintenance, we provide comprehensive digital services to help your business thrive. 
              <span className="text-neutral-dark font-medium"> Each service is designed to deliver real, measurable results.</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="bg-brand text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/portfolio"
                className="border-2 border-neutral-dark bg-white px-8 py-4 rounded-full font-semibold text-neutral-dark hover:bg-neutral-dark hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4" />
                <span>View Our Work</span>
              </a>
            </div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="pb-12 px-6 max-w-6xl mx-auto">
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => setActiveCategory(null)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                !activeCategory
                  ? 'bg-brand text-white shadow-lg'
                  : 'bg-neutral-surface text-neutral-text hover:bg-neutral-light border border-neutral-light'
              }`}
            >
              <Globe className="w-4 h-4" />
              All Services
            </button>
            {Object.entries(categories).map(([key, category]) => {
              const Icon = category.icon;
              return (
                <button
                  key={key}
                  onClick={() => setActiveCategory(key)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                    activeCategory === key
                      ? 'bg-brand text-white shadow-lg'
                      : 'bg-neutral-surface text-neutral-text hover:bg-neutral-light border border-neutral-light'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {category.name}
                </button>
              );
            })}
          </div>
        </section>

        {/* Services Grid */}
        <section className="pb-24 px-6 max-w-7xl mx-auto">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => {
              const Icon = service.icon;
              const isExpanded = expandedService === service.id;
              
              return (
                <div
                  key={service.id}
                  className={`bg-white/80 backdrop-blur-sm border rounded-2xl shadow-sm overflow-hidden transition-all duration-300 hover:shadow-lg ${
                    service.popular ? 'ring-2 ring-brand/20' : 'border-neutral-light'
                  }`}
                >
                  {/* Card Header */}
                  <div className="p-6 pb-4">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 rounded-full ${
                        service.category === 'core' ? 'bg-brand/10' :
                        service.category === 'technical' ? 'bg-accent/10' :
                        service.category === 'marketing' ? 'bg-navy/10' :
                        'bg-brand/10'
                      }`}>
                        <Icon className={`w-6 h-6 ${
                          service.category === 'core' ? 'text-brand' :
                          service.category === 'technical' ? 'text-accent' :
                          service.category === 'marketing' ? 'text-navy' :
                          'text-brand'
                        }`} />
                      </div>
                      {service.popular && (
                        <span className="bg-brand/10 text-brand text-xs font-semibold px-3 py-1 rounded-full">
                          Popular
                        </span>
                      )}
                    </div>
                    
                    <h3 className="text-xl font-heading font-bold text-neutral-dark mb-2">
                      {service.title}
                    </h3>
                    <p className="text-brand font-medium text-sm mb-3">
                      {service.subtitle}
                    </p>
                    <p className="text-neutral-text text-sm leading-relaxed mb-4">
                      {service.description}
                    </p>

                    {/* Pricing */}
                    <div className="flex items-center justify-between text-sm mb-4">
                      <span className="text-neutral-text">Starting at</span>
                      <span className="font-bold text-navy">{service.pricing.starting}</span>
                    </div>
                  </div>

                  {/* Expandable Content */}
                  {isExpanded && (
                    <div className="border-t border-neutral-light">
                      {/* Features */}
                      <div className="p-6 pb-4">
                        <h4 className="font-semibold text-neutral-dark mb-3 flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-brand" />
                          What's Included
                        </h4>
                        <ul className="space-y-2 text-sm text-neutral-text">
                          {service.features.map((feature, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <CheckCircle className="w-4 h-4 text-brand flex-shrink-0 mt-0.5" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Benefits */}
                      <div className="px-6 pb-4">
                        <h4 className="font-semibold text-neutral-dark mb-3">Benefits</h4>
                        <ul className="space-y-1 text-sm text-neutral-text">
                          {service.benefits.map((benefit, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <ArrowRight className="w-3 h-3 text-accent flex-shrink-0 mt-1" />
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Pricing Details */}
                      <div className="px-6 pb-6">
                        <div className="bg-neutral-light/50 rounded-lg p-4">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-neutral-text">Typical Range:</span>
                            <span className="font-semibold text-navy">{service.pricing.typical}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Card Footer */}
                  <div className="p-6 pt-0 flex flex-col gap-3">
                    <button
                      onClick={() => setExpandedService(isExpanded ? null : service.id)}
                      className="text-brand font-medium text-sm hover:text-brand/80 transition-colors flex items-center gap-1"
                    >
                      {isExpanded ? 'Show Less' : 'Learn More'}
                      <ArrowRight className={`w-3 h-3 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                    </button>
                    <a
                      href="/contact"
                      className="bg-brand text-white px-4 py-2 rounded-lg font-medium text-center hover:bg-brand/90 transition-colors text-sm"
                    >
                      Get Started
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* CTA Section */}
        <section className="pb-24 px-6 max-w-5xl mx-auto">
          <div className="bg-gradient-to-r from-brand/10 to-accent/10 rounded-2xl p-8 sm:p-12 text-center border border-neutral-light">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-neutral-dark mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-neutral-text mb-6 max-w-2xl mx-auto">
              Every project starts with a conversation. Let's discuss your goals and create a custom solution that delivers results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="bg-brand text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                Get Free Consultation
              </a>
              <a
                href="/pricing"
                className="border-2 border-neutral-dark bg-white px-8 py-4 rounded-full font-semibold text-neutral-dark hover:bg-neutral-dark hover:text-white transition-all duration-300"
              >
                View Pricing Plans
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}