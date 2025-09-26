import Image from "next/image";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  link: string;
  date?: string;
  stack?: string[];
}

export default function ProjectCard({
  title,
  description,
  image,
  link,
  date,
  stack,
}: ProjectCardProps) {
  return (
    <a
      href={link}
  className="group flex flex-col rounded-2xl border-2 border-transparent bg-gradient-to-br from-neutral-surface to-neutral-surface/50 overflow-hidden shadow-lg hover:shadow-2xl hover:border-brand/30 transition-all duration-300 transform hover:-translate-y-1"
    >
      {/* Project Image */}
      <div className="relative h-48 w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-brand/10 to-transparent z-10"></div>
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Text Content */}
      <div className="flex flex-col flex-1 p-6">
        <div className="flex-1 space-y-3">
          <h3 className="text-xl font-heading font-semibold text-navy group-hover:text-brand transition-colors">
            {title}
          </h3>

          {date && (
            <p className="text-xs text-neutral-dark uppercase tracking-wide font-semibold">
              {new Date(date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
              })}
            </p>
          )}

          <p className="text-neutral-text font-body text-sm leading-relaxed line-clamp-3">
            {description}
          </p>

          {/* Stack Tags */}
          {stack && stack.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {stack.map((tech, index) => (
                <span
                  key={tech}
                  className={`px-3 py-1 text-xs font-medium rounded-full shadow-sm ${
                    index % 3 === 0 
                      ? 'bg-gradient-to-r from-brand/20 to-brand/10 text-brand border border-brand/20' 
                      : index % 3 === 1 
                      ? 'bg-gradient-to-r from-accent/20 to-accent/10 text-navy border border-accent/20'
                      : 'bg-gradient-to-r from-navy/20 to-navy/10 text-navy border border-navy/20'
                  }`}
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* CTA */}
        <span className="mt-5 inline-block text-sm font-medium bg-gradient-to-r from-brand to-brand/70 bg-clip-text text-transparent group-hover:from-brand/90 group-hover:to-brand/50 transition-all">
          View Case Study →
        </span>
      </div>
    </a>
  );
}
