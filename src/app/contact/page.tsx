"use client";

import { useState } from "react";
import { Mail, Linkedin } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import Badge from "@/components/ui/Badge";
import BackgroundBlobs from "@/components/ui/BackgroundBlobs";

export default function ContactPage() {
  useScrollAnimation();
  
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [selectedBudget, setSelectedBudget] = useState<string>("");
  const [selectedTimeline, setSelectedTimeline] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrors({});

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch("https://formspree.io/f/mjkrnyrn", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        form.reset();
        setSelectedBudget("");
        setSelectedTimeline("");
        setTimeout(() => setStatus("idle"), 4000);
      } else if (data?.errors) {
        const newErrors: { [key: string]: string } = {};
        data.errors.forEach((err: { field?: string; message: string }) => {
          if (err.field) newErrors[err.field] = err.message;
        });
        setErrors(newErrors);
        setStatus("error");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
  <main className="relative bg-gradient-to-br from-brand/20 via-neutral-surface to-brand/15">
      <BackgroundBlobs variant="default" />

            <div className="relative">
        <section className="pt-32 pb-16">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <Badge className="mb-6 scroll-animate">
              Ready to Start?
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-navy mb-6 scroll-animate">
              Let's Build Something 
              <span className="bg-gradient-to-r from-brand to-brand/70 bg-clip-text text-transparent"> Amazing</span>
            </h1>
            <p className="text-xl text-neutral-text font-body mb-8 leading-relaxed max-w-3xl mx-auto scroll-animate">
              Have a project in mind? We'd love to hear about it. Tell us your vision, and we'll help bring it to life with stunning design and flawless execution.
            </p>
            <div className="grid md:grid-cols-3 gap-6 text-sm text-neutral-text max-w-2xl mx-auto scroll-animate">
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-brand rounded-full"></div>
                <span>24-hour response</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span>Free consultation</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span>No commitment required</span>
              </div>
            </div>
          </div>
        </section>

        {/* What to Expect Section */}
        <section className="mx-auto max-w-5xl px-6 pb-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-neutral-surface/80 backdrop-blur-sm border border-neutral-light rounded-xl p-5 text-center shadow-sm scroll-animate">
              <div className="w-10 h-10 bg-brand/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <div className="w-5 h-5 bg-brand rounded-full"></div>
              </div>
              <h3 className="font-heading font-semibold text-navy mb-2">Discovery Call</h3>
              <p className="text-sm text-neutral-text">We'll discuss your vision, goals, and requirements in detail</p>
            </div>
            <div className="bg-neutral-surface/80 backdrop-blur-sm border border-neutral-light rounded-xl p-5 text-center shadow-sm scroll-animate scroll-animate-delay-100">
              <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <div className="w-5 h-5 bg-accent rounded-full"></div>
              </div>
              <h3 className="font-heading font-semibold text-navy mb-2">Custom Proposal</h3>
              <p className="text-sm text-neutral-text">Receive a detailed proposal tailored to your specific needs</p>
            </div>
            <div className="bg-neutral-surface/80 backdrop-blur-sm border border-neutral-light rounded-xl p-5 text-center shadow-sm scroll-animate scroll-animate-delay-200">
              <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <div className="w-5 h-5 bg-accent rounded-full"></div>
              </div>
              <h3 className="font-heading font-semibold text-navy mb-2">Transparent Process</h3>
              <p className="text-sm text-neutral-text">Clear timelines, milestones, and regular updates throughout</p>
            </div>
            <div className="bg-neutral-surface/80 backdrop-blur-sm border border-neutral-light rounded-xl p-5 text-center shadow-sm scroll-animate scroll-animate-delay-300">
              <div className="w-10 h-10 bg-brand/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <div className="w-5 h-5 bg-brand rounded-full"></div>
              </div>
              <h3 className="font-heading font-semibold text-navy mb-2">Ongoing Support</h3>
              <p className="text-sm text-neutral-text">Continued assistance even after your project goes live</p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-6 pb-20">
          <form
            onSubmit={handleSubmit}
            className="bg-neutral-surface rounded-2xl shadow-xl overflow-hidden scroll-animate"
          >
            <div className="bg-gradient-to-r from-brand to-brand/70 px-8 py-8">
              <h2 className="text-2xl font-heading font-bold text-neutral-contrast mb-2">
                Start Your Project
              </h2>
              <p className="text-neutral-contrast/90 text-sm font-body">
                Fill out the form below and we'll get back to you within 24 hours with next steps.
              </p>
            </div>

            <div className="p-8 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-neutral-dark mb-3">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full px-4 py-4 border-2 rounded-xl font-body focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300 shadow-sm border-neutral-light focus:ring-brand focus:border-brand bg-neutral-surface hover:bg-neutral-surface hover:border-neutral-light"
                    placeholder="Your full name"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-neutral-dark mb-3">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-4 py-4 border-2 rounded-xl font-body focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300 shadow-sm border-neutral-light focus:ring-accent focus:border-accent bg-neutral-surface hover:bg-neutral-surface hover:border-neutral-light"
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>

              {/* Budget Pills */}
              <div>
                <label className="block text-sm font-semibold text-neutral-dark mb-2">
                  Budget Range
                </label>
                <p className="text-xs text-neutral-text mb-3">
                  Help us understand your project scope (optional but helpful for accurate proposals)
                </p>
                <div className="flex flex-wrap gap-3">
                  {["<$1000", "$1000-$3000", "$3000-$10k", "$10k+"].map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setSelectedBudget(selectedBudget === option ? "" : option)
                      }
                      className={`px-4 py-2 rounded-full border text-sm font-medium transition-all duration-200 select-none transform ${
                        selectedBudget === option
                          ? "bg-brand text-neutral-contrast border-brand scale-105 shadow-md shadow-brand/30"
                          : "bg-neutral-surface border-neutral-light text-neutral-dark hover:bg-neutral-surface hover:border-neutral-light hover:scale-105"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Timeline Pills */}
              <div>
                <label className="block text-sm font-semibold text-neutral-dark mb-2">
                  Project Timeline
                </label>
                <p className="text-xs text-neutral-text mb-3">
                  When would you like to get started? This helps us plan our resources accordingly
                </p>
                <div className="flex flex-wrap gap-3">
                  {["ASAP (1–2 weeks)", "1-3 months", "3-6 months", "Flexible"].map(
                    (option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() =>
                          setSelectedTimeline(selectedTimeline === option ? "" : option)
                        }
                        className={`px-4 py-2 rounded-full border text-sm font-medium transition-all duration-200 select-none transform ${
                          selectedTimeline === option
                            ? "bg-accent text-neutral-contrast border-accent scale-105 shadow-md shadow-accent/30"
                            : "bg-neutral-surface border-neutral-light text-neutral-dark hover:bg-neutral-surface hover:border-neutral-light hover:scale-105"
                        }`}
                      >
                        {option}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-neutral-dark mb-2">
                  Project Details
                </label>
                <p className="text-xs text-neutral-text mb-3">
                  Tell us about your vision, goals, target audience, and any specific features or requirements
                </p>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  className="w-full px-4 py-4 border-2 rounded-xl font-body resize-y focus:outline-none focus:ring-4 focus:ring-opacity-20 transition-all duration-300 shadow-sm border-neutral-light focus:ring-brand focus:border-brand bg-neutral-surface hover:bg-neutral-surface hover:border-neutral-light"
                  placeholder="Example: I need a modern e-commerce website for my clothing brand. The target audience is young professionals aged 25-35. Key features should include product catalog, shopping cart, user accounts, and mobile responsiveness. I'm looking for a clean, minimalist design with fast loading times..."
                  required
                ></textarea>
              </div>

              <input type="hidden" name="_subject" value="New Craytivo Contact" />
              <input type="hidden" name="budget" value={selectedBudget} />
              <input type="hidden" name="timeline" value={selectedTimeline} />

              <div className="flex flex-col items-start">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="bg-gradient-to-r from-brand to-brand/70 text-neutral-contrast px-8 py-3 rounded-full font-semibold font-body hover:opacity-90 transition shadow-md cursor-pointer disabled:opacity-70"
                >
                  {status === "loading" ? "Sending..." : "Send Message"}
                </button>

                {status === "success" && (
                  <div className="flex items-center gap-2 mt-4 animate-fade-in">
                    <p className="text-navy font-medium">
                      Thank you! Your message has been sent.
                    </p>
                  </div>
                )}
                {status === "error" && (
                  <p className="text-navy font-medium mt-4">
                    Oops! Something went wrong. Please try again later.
                  </p>
                )}
              </div>
            </div>
          </form>

          <div className="mt-16 text-center space-y-6">
            <div className="bg-neutral-surface/80 backdrop-blur-sm border border-neutral-light rounded-xl p-8 max-w-2xl mx-auto shadow-sm scroll-animate">
              <h3 className="text-lg font-heading font-semibold text-navy mb-4">
                Other Ways to Reach Us
              </h3>
              <p className="text-neutral-text mb-6 leading-relaxed">
                Prefer a different way to connect? We're flexible and responsive across all channels. 
                Whether you want to discuss your project over email, connect on LinkedIn, or schedule 
                a quick call, we're here to help.
              </p>
              
              <div className="grid md:grid-cols-2 gap-4">
                <a 
                  href="mailto:craytivo@gmail.com" 
                  className="flex items-center justify-center gap-3 p-4 border border-neutral-light rounded-lg hover:bg-brand/5 hover:border-brand/20 transition-all group"
                >
                  <Mail className="w-5 h-5 text-brand group-hover:scale-110 transition-transform" />
                  <div className="text-left">
                    <div className="font-medium text-neutral-dark">Email Us</div>
                    <div className="text-sm text-neutral-text">craytivo@gmail.com</div>
                  </div>
                </a>
                
                <a 
                  href="https://linkedin.com" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 p-4 border border-neutral-light rounded-lg hover:bg-accent/5 hover:border-accent/20 transition-all group"
                >
                  <Linkedin className="w-5 h-5 text-navy group-hover:scale-110 transition-transform" />
                  <div className="text-left">
                    <div className="font-medium text-neutral-dark">Connect on LinkedIn</div>
                    <div className="text-sm text-neutral-text">linkedin.com/company/craytivo</div>
                  </div>
                </a>
              </div>
            </div>

            <p className="text-sm text-neutral-text/70 max-w-lg mx-auto leading-relaxed scroll-animate scroll-animate-delay-200">
              We typically respond within 2-4 hours during business days. 
              For urgent inquiries, email is usually the fastest way to reach us.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
