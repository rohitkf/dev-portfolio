import { cacheLife, cacheTag } from "next/cache"

export type Project = {
  id: string
  title: string
  description: string
  image: { src: string; alt: string; width: number; height: number } | null
  techs: string[]
  liveUrl?: string
  githubUrl?: string
  kaggleUrl?: string
}

type Link = { sys: { id: string } }

type AssetFields = {
  title?: string
  file?: {
    url?: string
    details?: { image?: { width: number; height: number } }
  }
}

type EntriesResponse = {
  items: {
    sys: { id: string }
    fields: {
      title?: string
      description?: string
      image?: Link
      techs?: string[]
      liveDemoUrl?: string
      githubRepoUrl?: string
      kaggleUrl?: string
      featuredOrder?: number
    }
  }[]
  includes?: { Asset?: { sys: { id: string }; fields: AssetFields }[] }
}

const CONTENT_TYPE = "productPage"

/** Shown only when Contentful is not configured (e.g. a fresh local clone). */
const fallbackProjects: Project[] = [
  {
    id: "chatty",
    title: "Chatty",
    description:
      "Chat with any uploaded PDF. Retrieval-augmented generation finds the relevant passages and an LLM answers from them.",
    image: null,
    techs: [
      "Next.js",
      "LangChain",
      "OpenAI",
      "Pinecone",
      "Neon",
      "AWS S3",
      "Stripe",
      "Clerk",
    ],
    githubUrl: "https://github.com/rohitkf/chatty",
  },
  {
    id: "groq-mate",
    title: "GroqMate",
    description:
      "A chat app for talking to large language models through the Groq API, with chat history and streamed responses.",
    image: null,
    techs: ["Python", "Streamlit", "Groq API", "LangChain"],
    githubUrl: "https://github.com/rohitkf/groq-mate",
  },
  {
    id: "summify",
    title: "Summify",
    description:
      "Summarises the positive and negative reviews of e-commerce products, using RoBERTa for sentiment and PEGASUS for the summaries.",
    image: null,
    techs: [
      "TensorFlow",
      "Streamlit",
      "pandas",
      "NumPy",
      "Matplotlib",
      "seaborn",
    ],
    githubUrl: "https://github.com/rohitkf/summify",
  },
]

/**
 * Projects come from Contentful's Content Delivery API. The result is cached
 * and refreshed in the background about once an hour, so publishing in
 * Contentful does not need a redeploy.
 */
export async function getProjects(): Promise<Project[]> {
  "use cache"
  cacheLife("hours")
  cacheTag("projects")

  const space = process.env.CONTENTFUL_SPACE_ID
  const token = process.env.CONTENTFUL_ACCESS_TOKEN
  const environment = process.env.CONTENTFUL_ENVIRONMENT || "master"

  if (!space || !token) {
    console.warn(
      "[projects] CONTENTFUL_SPACE_ID / CONTENTFUL_ACCESS_TOKEN are not set; showing the built-in project list instead."
    )
    return fallbackProjects
  }

  const url = new URL(
    `https://cdn.contentful.com/spaces/${space}/environments/${environment}/entries`
  )
  url.searchParams.set("content_type", CONTENT_TYPE)
  url.searchParams.set("include", "1")

  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!response.ok) {
    throw new Error(
      `[projects] Contentful responded ${response.status} ${response.statusText}`
    )
  }

  const data = (await response.json()) as EntriesResponse
  const assets = new Map(
    (data.includes?.Asset ?? []).map((asset) => [asset.sys.id, asset.fields])
  )

  // Lowest "Featured order" first; entries without one keep Contentful's
  // order and follow the numbered ones.
  const items = data.items.toSorted((a, b) => {
    const first = a.fields.featuredOrder
    const second = b.fields.featuredOrder
    if (first === second) return 0
    if (first === undefined) return 1
    if (second === undefined) return -1
    return first - second
  })

  return items.map(({ sys, fields }) => {
    const asset = fields.image ? assets.get(fields.image.sys.id) : undefined
    const file = asset?.file
    const size = file?.details?.image

    return {
      id: sys.id,
      title: fields.title ?? "Untitled project",
      description: fields.description ?? "",
      image:
        file?.url && size
          ? {
              src: file.url.startsWith("//") ? `https:${file.url}` : file.url,
              alt: asset?.title ?? "",
              width: size.width,
              height: size.height,
            }
          : null,
      techs: fields.techs ?? [],
      liveUrl: fields.liveDemoUrl || undefined,
      githubUrl: fields.githubRepoUrl || undefined,
      kaggleUrl: fields.kaggleUrl || undefined,
    }
  })
}
