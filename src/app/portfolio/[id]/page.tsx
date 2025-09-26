import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import Image from "next/image";
import Link from "next/link";
import { Code, Sparkles } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import BackgroundBlobs from "@/components/ui/BackgroundBlobs";

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);

  if (!project) return notFound();

  const relatedProjects = projects
    .filter((p) => p.id !== project.id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  return (
    <main className="bg-neutral-surface">
      {/* Hero + Overview Container */}
  <section className="relative overflow-hidden bg-gradient-to-br from-neutral-light via-neutral-surface to-neutral-surface pt-32 py-24">
  {/* Background Blobs */}
  <BackgroundBlobs variant="caseStudy" />

        <div className="relative mx-auto max-w-7xl grid grid-cols-1 gap-16 px-6 md:grid-cols-2 lg:gap-20">
          {/* LEFT: Hero Text */}
          <div className="space-y-8">
            <SectionHeader
              eyebrow="🚀 Case Study"
              title={project.title}
              titleAs="h1"
              align="left"
              spacing="md"
              description={project.description}
            />

            {project.category && (
              <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-navy">
                {project.category}
              </div>
            )}

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              {project.ctaUrl && (
                <a
                  href={project.ctaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-brand text-neutral-contrast px-6 py-3 rounded-full font-medium shadow-md hover:scale-105 hover:bg-navy transition transform"
                >
                  {project.ctaLabel}
                </a>
              )}
              <Link
                href="/portfolio"
                className="border border-neutral-light bg-neutral-surface px-6 py-3 rounded-full font-medium text-neutral-dark hover:text-brand hover:border-brand transition"
              >
                Back to Portfolio
              </Link>
            </div>

            <p className="text-sm text-neutral-text pt-4">
              Completed in{" "}
              <span className="font-medium text-neutral-dark">
                {new Date(project.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                })}
              </span>
            </p>

            {/* Overview seamlessly flows here */}
            {project.overview && (
              <div className="pt-12 border-l-4 border-brand pl-6">
                <h2 className="text-2xl font-heading font-bold bg-gradient-to-r from-brand to-brand/70 bg-clip-text text-transparent mb-4">
                  Project Overview
                </h2>
                <p className="text-lg leading-relaxed text-neutral-text">
                  {project.overview}
                </p>
              </div>
            )}
          </div>

          {/* RIGHT: Mockups + Inline Details */}
          <div className="relative flex flex-col items-center space-y-10">
            {/* Mockups side by side */}
            <div className="flex items-end gap-6">
              {/* Desktop */}
              <div className="relative w-full max-w-md rounded-2xl border border-neutral-light bg-neutral-surface shadow-xl overflow-hidden group">
                <div className="bg-neutral-dark h-6 flex items-center gap-1 px-3">
                  <span className="w-3 h-3 rounded-full bg-brand"></span>
                  <span className="w-3 h-3 rounded-full bg-accent"></span>
                  <span className="w-3 h-3 rounded-full bg-neutral-light"></span>
                </div>
                <Image
                  src={project.desktopImage}
                  alt={`${project.title} Desktop`}
                  width={600}
                  height={400}
                  className="object-cover w-full"
                />
              </div>

              {/* Mobile */}
              <div className="relative w-32 sm:w-40 rounded-2xl border border-neutral-light bg-neutral-surface shadow-xl overflow-hidden group">
                <div className="bg-neutral-dark h-5 flex items-center justify-center">
                  <span className="w-12 h-1 bg-neutral-light rounded"></span>
                </div>
                <Image
                  src={project.mobileImage}
                  alt={`${project.title} Mobile`}
                  width={200}
                  height={400}
                  className="object-cover w-full"
                />
              </div>
            </div>

            {/* Inline Details */}
            <div className="w-full space-y-8 text-left">
              {project.stack && (
                <div>
                  <h2 className="flex items-center gap-2 text-lg font-heading font-semibold text-navy mb-2">
                    <Code className="w-5 h-5 text-brand" /> Tech Stack
                  </h2>
                  <p className="text-neutral-text">{project.stack.join(", ")}</p>
                </div>
              )}

              {project.features && (
                <div>
                  <h2 className="flex items-center gap-2 text-lg font-heading font-semibold text-navy mb-2">
                    <Sparkles className="w-5 h-5 text-brand" /> Key Features
                  </h2>
                  <ul className="list-disc list-inside text-neutral-text space-y-1">
                    {project.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="bg-neutral-light py-20 mt-0 relative z-10">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeader
              title="Related Projects"
              align="center"
              spacing="md"
              className="mb-12"
            />
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((p) => (
                <Link
                  key={p.id}
                  href={p.link}
                  className="group block rounded-2xl overflow-hidden border border-neutral-light bg-neutral-surface shadow-md hover:shadow-xl transition"
                >
                  <div className="relative w-full h-56">
                    <Image
                      src={p.desktopImage}
                      alt={p.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-heading font-semibold text-navy group-hover:text-brand transition">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm text-neutral-text line-clamp-3">
                      {p.description}
                    </p>
                    <span className="mt-4 inline-block text-sm text-brand font-medium">
                      View Case Study →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
