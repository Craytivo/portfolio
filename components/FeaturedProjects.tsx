import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

interface FeaturedProjectsProps {
  limit?: number;
}

export default function FeaturedProjects({ limit }: FeaturedProjectsProps) {
  const featured = limit ? projects.slice(0, limit) : projects;

  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-light bg-neutral-surface/80 px-4 py-2 text-sm font-medium text-brand shadow-sm mb-6">
            ✨ Portfolio
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy mb-6">
            Websites That Drive Real Business Results
          </h2>
          <p className="text-lg text-neutral-text leading-relaxed">
            See how we've helped businesses like yours increase their online revenue, generate more leads, and dominate their competition with high-converting websites.
          </p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              image={project.desktopImage}
              link={project.link}
              date={project.date}
              stack={project.stack}
            />
          ))}
        </div>
        
        <div className="text-center mt-16">
          <a
            href="/portfolio"
            className="inline-block bg-gradient-to-r from-brand to-brand/70 text-neutral-contrast px-8 py-4 rounded-full font-semibold shadow-lg hover:opacity-90 transition"
          >
            View All Success Stories
          </a>
        </div>
      </div>
    </section>
  );
}
