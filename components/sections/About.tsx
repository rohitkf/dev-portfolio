import Image from "next/image"
import portrait from "@/public/profile.png"
import { recognition } from "@/lib/content"

export function About() {
  return (
    <section id="about" data-scene className="wrap py-32 md:py-48">
      <div className="grid gap-14 md:grid-cols-12 md:gap-x-10 md:gap-y-20">
        <p
          data-scrub-words
          className="font-display text-[clamp(1.45rem,3vw,2.8rem)] leading-[1.24] font-normal tracking-[-0.03em] md:col-span-7 md:col-start-6"
        >
          I started as a backend and frontend engineer at Wipro and Chargebee,
          then took an MSc in data science. Since 2024 I&apos;ve built
          generative AI in London: agents for an FCA-regulated banking chatbot,
          and now an agentic recruitment platform.
        </p>

        <div className="flex items-center gap-6 md:col-span-4 md:col-start-6">
          <div
            data-reveal
            className="relative size-24 shrink-0 overflow-hidden rounded-full bg-linear-to-tr from-ember to-uv p-0.5 md:size-28"
          >
            <Image
              src={portrait}
              alt="Portrait of Rohit Kochikkat Francis"
              sizes="112px"
              placeholder="blur"
              className="size-full rounded-full bg-ink object-cover"
            />
          </div>
          <p data-reveal className="text-pretty text-haze">
            Hi, I&apos;m Rohit. I like AI that survives contact with real users:
            observable, evaluated and cheap enough to keep running.
          </p>
        </div>

        <div data-reveal-group className="md:col-span-3">
          <h3 data-reveal-item className="label text-haze">
            Recognition
          </h3>
          <ul className="mt-4 space-y-3 text-[0.9375rem]">
            {recognition.map((item) => (
              <li key={item} data-reveal-item className="text-pretty">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
