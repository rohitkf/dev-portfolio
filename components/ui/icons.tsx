import type { SVGProps } from "react"
import type { SocialId } from "@/lib/site"

type IconProps = SVGProps<SVGSVGElement>

const base = {
  width: "1em",
  height: "1em",
  viewBox: "0 0 24 24",
  "aria-hidden": true,
} as const

const stroke = {
  ...base,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const

export const ArrowUpRight = (props: IconProps) => (
  <svg {...stroke} {...props}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
)

export const ArrowDown = (props: IconProps) => (
  <svg {...stroke} {...props}>
    <path d="M12 5v14M6 13l6 6 6-6" />
  </svg>
)

const GitHub = (props: IconProps) => (
  <svg {...base} fill="currentColor" {...props}>
    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2" />
  </svg>
)

const LinkedIn = (props: IconProps) => (
  <svg {...base} fill="currentColor" {...props}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
)

const Kaggle = (props: IconProps) => (
  <svg {...base} fill="currentColor" {...props}>
    <path d="M18.83 23.86c-.03.09-.12.14-.27.14h-3.2c-.19 0-.36-.08-.5-.25l-5.29-6.73-1.47 1.4v5.26c0 .21-.11.32-.32.32H5.3c-.21 0-.32-.11-.32-.32V.32C4.98.11 5.09 0 5.3 0h2.48c.21 0 .32.11.32.32v14.38l6.34-6.41c.16-.16.32-.24.48-.24h3.31c.14 0 .24.06.3.18.04.14.03.25-.04.32l-6.7 6.48 6.98 8.69c.1.1.11.21.06.14Z" />
  </svg>
)

const Medium = (props: IconProps) => (
  <svg {...base} fill="currentColor" {...props}>
    <path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12Zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42ZM24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12Z" />
  </svg>
)

const Mail = (props: IconProps) => (
  <svg {...stroke} {...props}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3.5 7 8.5 6 8.5-6" />
  </svg>
)

const socialIcons: Record<SocialId, (props: IconProps) => React.JSX.Element> = {
  github: GitHub,
  linkedin: LinkedIn,
  kaggle: Kaggle,
  medium: Medium,
  email: Mail,
}

export function SocialIcon({ id, ...props }: IconProps & { id: SocialId }) {
  const Icon = socialIcons[id]
  return <Icon {...props} />
}

export { GitHub as GitHubIcon, Kaggle as KaggleIcon }
