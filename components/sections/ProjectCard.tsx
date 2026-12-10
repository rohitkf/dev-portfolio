"use client"

import { useId, useRef, useState } from "react"
import Image from "next/image"
import clsx from "clsx"
import { ArrowUpRight, GitHubIcon, KaggleIcon } from "@/components/ui/icons"
import { FINE_POINTER, gsap, MOTION_OK, useGSAP } from "@/lib/gsap"
import type { Project } from "@/lib/projects"

const COLLAPSED_LENGTH = 180
const COLLAPSED_TECHS = 6

export function ProjectCard({ project }: { project: Project }) {
  const root = useRef<HTMLElement>(null)
  const detailsId = useId()
  const [expanded, setExpanded] = useState(false)
  const long =
    project.description.length > COLLAPSED_LENGTH ||
    project.techs.length > COLLAPSED_TECHS
  const techs = expanded
    ? project.techs
    : project.techs.slice(0, COLLAPSED_TECHS)
  const hiddenTechs = project.techs.length - techs.length
  const primaryUrl = project.liveUrl ?? project.githubUrl ?? project.kaggleUrl

  // The image tilts toward the pointer, like a card held at an angle.
  useGSAP(
    () => {
      gsap.matchMedia().add(`${FINE_POINTER} and ${MOTION_OK}`, () => {
        const frame = root.current?.querySelector<HTMLElement>("[data-tilt]")
        if (!frame) return
        gsap.set(frame, { transformPerspective: 900 })
        const rotateX = gsap.quickTo(frame, "rotationX", {
          duration: 0.8,
          ease: "power3",
        })
        const rotateY = gsap.quickTo(frame, "rotationY", {
          duration: 0.8,
          ease: "power3",
        })

        const onMove = (event: PointerEvent) => {
          const bounds = frame.getBoundingClientRect()
          rotateY(((event.clientX - bounds.left) / bounds.width - 0.5) * 9)
          rotateX(((event.clientY - bounds.top) / bounds.height - 0.5) * -9)
        }
        const onLeave = () => {
          rotateX(0)
          rotateY(0)
        }

        frame.addEventListener("pointermove", onMove)
        frame.addEventListener("pointerleave", onLeave)
        return () => {
          frame.removeEventListener("pointermove", onMove)
          frame.removeEventListener("pointerleave", onLeave)
        }
      })
    },
    { scope: root }
  )

  const media = (
    <div
      data-tilt
      className="relative aspect-[5/3] overflow-hidden rounded-2xl border border-line bg-ink will-change-transform"
    >
      {project.image ? (
        project.image.width < project.image.height ? (
          // Portrait images are shown whole rather than cropped to the frame.
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(min-width: 768px) 30vw, 70vw"
            className="object-contain p-5 md:p-8"
          />
        ) : (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(min-width: 768px) 46vw, 100vw"
            className="object-cover object-top-left transition-[scale] duration-1000 ease-(--ease-out-expo) group-hover:scale-[1.04]"
          />
        )
      ) : (
        <span className="absolute inset-0 grid place-items-center font-display text-5xl text-haze/40">
          {project.title.slice(0, 1)}
        </span>
      )}
    </div>
  )

  return (
    <article ref={root} data-reveal className="group">
      {primaryUrl ? (
        <a
          href={primaryUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title}`}
          className="block"
        >
          {media}
        </a>
      ) : (
        media
      )}

      <div id={detailsId} className="mt-6 md:mt-8">
        <h3 className="font-display text-[clamp(1.35rem,2.3vw,2rem)] leading-tight font-medium tracking-[-0.035em]">
          {project.title}
        </h3>

        {project.description && (
          <p
            className={clsx(
              "mt-3 max-w-xl text-pretty whitespace-pre-line text-haze",
              !expanded && "line-clamp-3"
            )}
          >
            {project.description}
          </p>
        )}

        {techs.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2">
            {techs.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-line px-3 py-1.5 label text-haze"
              >
                {tech}
              </li>
            ))}
            {hiddenTechs > 0 && (
              <li className="px-1 py-1.5 label text-haze">
                +{hiddenTechs} more
              </li>
            )}
          </ul>
        )}

        {long && (
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={detailsId}
            onClick={() => setExpanded((value) => !value)}
            className="link-underline mt-4 block text-sm font-semibold"
          >
            {expanded ? "Show less" : "Show more"}
          </button>
        )}

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
          {project.liveUrl && (
            <ProjectLink href={project.liveUrl}>
              View demo <ArrowUpRight />
            </ProjectLink>
          )}
          {project.githubUrl && (
            <ProjectLink href={project.githubUrl}>
              <GitHubIcon /> Source on GitHub
            </ProjectLink>
          )}
          {project.kaggleUrl && (
            <ProjectLink href={project.kaggleUrl}>
              <KaggleIcon /> Notebook on Kaggle
            </ProjectLink>
          )}
        </div>
      </div>
    </article>
  )
}

function ProjectLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="link-underline inline-flex items-center gap-2"
    >
      {children}
    </a>
  )
}
