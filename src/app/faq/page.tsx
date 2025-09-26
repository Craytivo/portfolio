"use client";

import { useState } from "react";
import { ChevronDown, Clock, Palette, Shield, CreditCard, Users, Zap } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
  icon: React.ComponentType<{ className?: string }>;
  category: "timeline" | "process" | "pricing" | "support";
}

const faqData: FAQItem[] = [
  // Timeline Questions
  {
    question: "How long does it take to build a website?",
    answer: "Most projects are completed within 2-3 weeks from start to launch. Simple landing pages can be done in 1-2 weeks, while complex e-commerce or custom functionality may take 3-4 weeks. We'll give you an exact timeline during our initial consultation based on your specific requirements.",
    icon: Clock,
    category: "timeline"
  },
  {
    question: "What's your typical project timeline breakdown?",
    answer: "Week 1: Discovery, planning, and design mockups. Week 2: Development, content integration, and initial testing. Week 3: Revisions, final testing, and launch. We keep you updated throughout with regular check-ins and progress updates.",
    icon: Zap,
    category: "timeline"
  },

  // Process Questions
  {
    question: "What if I need revisions or changes?",
    answer: "All projects include up to 3 rounds of revisions at no extra cost. We want you to be 100% satisfied with your website. Additional revisions beyond the included rounds are billed at $75/hour, but most clients find the included revisions more than sufficient.",
    icon: Palette,
    category: "process"
  },
  {
    question: "What do you need from me to get started?",
    answer: "Just your content (text, images, branding), any specific features you want, and examples of sites you like. Don't worry if you don't have everything ready - we can help you with copywriting and stock images if needed. We'll guide you through exactly what's needed during our discovery call.",
    icon: Users,
    category: "process"
  },
  {
    question: "Do you provide content writing and images?",
    answer: "Yes! We offer professional copywriting services and can source high-quality stock images for your site. Content writing starts at $500 for a complete website, and we'll handle image selection and optimization as part of the development process.",
    icon: Palette,
    category: "process"
  },
  {
    question: "Will my website be mobile-friendly?",
    answer: "Absolutely. Every website we build is fully responsive and optimized for all devices - mobile, tablet, and desktop. We test thoroughly across different screen sizes and browsers to ensure a perfect user experience everywhere.",
    icon: Shield,
    category: "process"
  },

  // Pricing Questions
  {
    question: "What's included in your pricing?",
    answer: "Everything you need for a complete website: custom design, responsive development, SEO optimization, speed optimization, 3 months free hosting, SSL certificate, and ongoing support. No hidden fees or surprise charges.",
    icon: CreditCard,
    category: "pricing"
  },
  {
    question: "Do you offer payment plans?",
    answer: "Yes! We offer flexible payment options: 50% upfront and 50% on completion, or split into 3 payments (40% upfront, 30% at midpoint, 30% on completion). We want to make professional web development accessible to all businesses.",
    icon: CreditCard,
    category: "pricing"
  },
  {
    question: "Are there any ongoing costs?",
    answer: "After the included 3 months, hosting is $25/month which includes security updates, backups, and basic maintenance. Domain registration is typically $15/year. These are industry-standard costs to keep your website running smoothly.",
    icon: Shield,
    category: "pricing"
  },

  // Support Questions
  {
    question: "What kind of support do you provide after launch?",
    answer: "You get 30 days of free support for any bugs or issues. After that, we offer monthly maintenance plans starting at $99/month for updates, security monitoring, and content changes. Emergency fixes are always available within 24 hours.",
    icon: Shield,
    category: "support"
  },
  {
    question: "Can I update the website myself?",
    answer: "Yes! We build most sites on user-friendly platforms like WordPress or provide easy-to-use admin panels. We'll train you on how to make basic updates, and provide video tutorials for reference. Technical changes can always be handled by us.",
    icon: Users,
    category: "support"
  },
  {
    question: "What if I'm not satisfied with the final result?",
    answer: "We stand behind our work with a 100% satisfaction guarantee. If you're not happy after all revisions, we'll continue working until you are, or provide a full refund. In 5+ years of business, we've never had to issue a refund because we work closely with you throughout the process.",
    icon: Shield,
    category: "support"
  }
];

const categories = {
  timeline: { name: "Timeline & Process", color: "brand" },
  process: { name: "Design & Development", color: "accent" },
  pricing: { name: "Pricing & Payment", color: "navy" },
  support: { name: "Support & Maintenance", color: "brand" }
};

export default function FAQPage() {
  const [openItems, setOpenItems] = useState<number[]>([]);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const toggleItem = (index: number) => {
    setOpenItems(prev =>
      prev.includes(index)
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const filteredFAQs = activeCategory
    ? faqData.filter(item => item.category === activeCategory)
    : faqData;

  return (
    <main className="relative bg-gradient-to-br from-brand/5 via-white to-accent/5 min-h-screen">
      {/* Background Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-brand/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>

      <div className="relative">
        {/* Hero Section */}
        <section className="pt-32 pb-16 text-center px-6 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-light bg-neutral-surface px-4 py-2 text-sm font-medium text-brand shadow-sm mb-6">
            <Shield className="w-4 h-4" />
            Frequently Asked Questions
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-neutral-dark mb-6">
            Got Questions?
            <br />
            <span className="bg-gradient-to-r from-brand to-brand/70 bg-clip-text text-transparent">
              We've Got Answers
            </span>
          </h1>
          
          <p className="text-xl text-neutral-text leading-relaxed max-w-2xl mx-auto">
            Everything you need to know about our web development process, pricing, and support. 
            <span className="text-neutral-dark font-medium"> Can't find what you're looking for? Just ask!</span>
          </p>
        </section>

        {/* Category Filter */}
        <section className="pb-12 px-6 max-w-6xl mx-auto">
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => setActiveCategory(null)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                !activeCategory
                  ? 'bg-brand text-white shadow-lg'
                  : 'bg-neutral-surface text-neutral-text hover:bg-neutral-light border border-neutral-light'
              }`}
            >
              All Questions
            </button>
            {Object.entries(categories).map(([key, category]) => (
              <button
                key={key}
                onClick={() => setActiveCategory(key)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeCategory === key
                    ? 'bg-brand text-white shadow-lg'
                    : 'bg-neutral-surface text-neutral-text hover:bg-neutral-light border border-neutral-light'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </section>

        {/* FAQ Items */}
        <section className="pb-24 px-6 max-w-4xl mx-auto">
          <div className="space-y-4">
            {filteredFAQs.map((item, index) => {
              const isOpen = openItems.includes(index);
              const Icon = item.icon;
              
              return (
                <div
                  key={index}
                  className="bg-white/80 backdrop-blur-sm border border-neutral-light rounded-xl shadow-sm overflow-hidden"
                >
                  <button
                    onClick={() => toggleItem(index)}
                    className="w-full px-6 py-5 text-left flex items-center gap-4 hover:bg-neutral-light/50 transition-colors duration-200"
                  >
                    <div className="flex-shrink-0">
                      <Icon className="w-5 h-5 text-brand" />
                    </div>
                    <h3 className="flex-1 text-lg font-heading font-semibold text-neutral-dark">
                      {item.question}
                    </h3>
                    <ChevronDown 
                      className={`w-5 h-5 text-neutral-text transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`} 
                    />
                  </button>
                  
                  <div className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}>
                    <div className="px-6 pb-5 pt-2">
                      <div className="pl-9">
                        <p className="text-neutral-text leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* CTA Section */}
        <section className="pb-24 px-6 max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-brand/10 to-accent/10 rounded-2xl p-8 sm:p-12 text-center border border-neutral-light">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-neutral-dark mb-4">
              Still Have Questions?
            </h2>
            <p className="text-neutral-text mb-6 max-w-2xl mx-auto">
              Every project is unique, and we're here to answer any specific questions about your website needs. 
              Get a free consultation and detailed project quote.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="bg-brand text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                Get Free Consultation
              </a>
              <a
                href="mailto:hello@yourwebsite.com"
                className="border-2 border-neutral-dark bg-white px-8 py-4 rounded-full font-semibold text-neutral-dark hover:bg-neutral-dark hover:text-white transition-all duration-300"
              >
                Email Your Question
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}