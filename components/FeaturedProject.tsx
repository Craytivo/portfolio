import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects"; // import project data

interface FeaturedProjectProps {
  id: string;
  title: string;
  description: string;
  link: string;
  desktopImage: string;
  mobileImage: string;
  priority?: boolean;
}

export default function FeaturedProject({
  id,
  title,
  description,
  link,
  desktopImage,
  mobileImage,
  priority = false,
}: FeaturedProjectProps) {
  // Find the most recent project by date
  const mostRecentProject = projects.reduce((latest, current) =>
    new Date(current.date) > new Date(latest.date) ? current : latest
  );

  const isRecent = mostRecentProject.id === id;

  return (
    <div className="relative flex flex-col items-center">
      {/* Mockups side by side */}
      <div className="flex items-end gap-4 w-full justify-center">
        {/* Laptop/Desktop Mockup - Made much larger */}
        <Link
          href={link}
          className="relative w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg rounded-2xl border border-neutral-light bg-neutral-surface shadow-xl overflow-hidden group flex-shrink-0"
        >
          <div className="bg-neutral-dark h-6 flex items-center gap-1.5 px-3">
            <div className="w-3 h-3 rounded-full bg-brand flex-shrink-0"></div>
            <div className="w-3 h-3 rounded-full bg-accent flex-shrink-0"></div>
            <div className="w-3 h-3 rounded-full bg-neutral-light flex-shrink-0"></div>
          </div>
          <div className="relative w-full aspect-[16/10]">
            <Image
              src={desktopImage}
              alt={`${title} Desktop View`}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 90vw, (max-width: 768px) 80vw, (max-width: 1024px) 60vw, 700px"
              priority={priority}
            />
          </div>
        </Link>

        {/* Mobile Mockup - Smaller and positioned */}
        <Link
          href={link}
          className="relative w-24 sm:w-32 md:w-36 flex-shrink-0 rounded-2xl border border-neutral-light bg-neutral-surface shadow-xl overflow-hidden group"
        >
          <div className="bg-neutral-dark h-4 flex items-center justify-center">
            <span className="w-8 h-1 bg-neutral-light rounded"></span>
          </div>
          <div className="relative w-full aspect-[1/2]">
            <Image
              src={mobileImage}
              alt={`${title} Mobile View`}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 25vw, 150px"
            />
          </div>
        </Link>
      </div>

      {/* Caption */}
      <div className="mt-6 text-center">
        {/* Auto Badge */}
        {isRecent && (
          <span className="inline-block mb-3 px-3 py-1 text-xs font-medium rounded-full bg-brand text-neutral-contrast shadow-sm">
            Most Recent Project
          </span>
        )}

        <h3 className="text-xl font-heading font-semibold text-navy">
          {title}
        </h3>
        <p className="text-sm text-neutral-text max-w-sm">{description}</p>
      </div>
    </div>
  );
}
