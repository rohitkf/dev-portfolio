import { ArrowUpRight } from "@/components/ui/icons"
import { getProjects } from "@/lib/projects"
import { site } from "@/lib/site"
import { ProjectCard } from "./ProjectCard"

export async function Projects() {
  const projects = await getProjects()

  return (
    <section id="work" data-scene className="wrap py-28 md:py-40">
      <h2
        data-split
        className="max-w-[14ch] font-display text-[clamp(2rem,5.2vw,4.75rem)] leading-[1.05] font-medium tracking-[-0.04em]"
      >
        Some of my work
      </h2>

      {projects.length > 0 ? (
        <div className="mt-14 grid gap-x-10 gap-y-20 md:mt-24 md:grid-cols-2 md:gap-x-16 md:gap-y-28">
          {projects.map((project, index) => (
            // The right-hand column sits lower, so the grid reads as a
            // staggered path rather than two rigid rows.
            <div
              key={project.id}
              className={index % 2 === 1 ? "md:mt-36" : undefined}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      ) : (
        <div data-reveal className="mt-14 border-t border-line pt-10 md:mt-24">
          <p className="max-w-md text-pretty text-haze">
            Project write-ups are being updated. The code is on GitHub in the
            meantime.
          </p>
          <a
            href={site.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="button mt-8"
          >
            Browse GitHub
            <ArrowUpRight />
          </a>
        </div>
      )}
    </section>
  )
}
