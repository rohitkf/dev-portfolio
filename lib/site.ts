export const site = {
  name: "Rohit K F",
  fullName: "Rohit Kochikkat Francis",
  role: "AI Engineer",
  location: "London, UK",
  description:
    "Rohit Kochikkat Francis is an AI engineer in London. He builds generative AI agents and machine learning systems for financial services, and the products around them.",
  email: "rohit.kf.dev@gmail.com",
  url: "https://rohitkf.dev",
  cvPath: "/rohit-kf-cv.pdf",
  githubUrl: "https://github.com/rohitkf",
  /**
   * Turns on the "Open to work" badge, the open row at the end of the
   * journey and the matching contact copy.
   */
  openToWork: false,
} as const

export type SocialId = "github" | "linkedin" | "kaggle" | "medium" | "email"

export const socials: { id: SocialId; label: string; href: string }[] = [
  { id: "github", label: "GitHub", href: site.githubUrl },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/rohitkf/",
  },
  { id: "kaggle", label: "Kaggle", href: "https://www.kaggle.com/rkf2778" },
  { id: "medium", label: "Medium", href: "https://rohitkf.medium.com" },
  { id: "email", label: "Email", href: `mailto:${site.email}` },
]

/**
 * Page sections, in scroll order. `figure` is the caption shown in the HUD for
 * the shape the point cloud takes while that section is on screen, so the
 * order here must match the shape order in components/scene/shapes.ts.
 */
export const sections = [
  { id: "top", label: "Intro", figure: "Surface · z = sin(r) / r" },
  {
    id: "about",
    label: "About",
    figure: "Lorenz attractor · σ 10, ρ 28, β 8/3",
  },
  { id: "journey", label: "Journey", figure: "Double helix" },
  { id: "skills", label: "Skills", figure: "Clusters · k = 4" },
  { id: "work", label: "Work", figure: "Polar grid" },
  { id: "contact", label: "Contact", figure: "Torus" },
] as const

export const navLinks = sections.slice(1)

export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL
  if (explicit) return explicit.replace(/\/$/, "")
  return site.url
}
