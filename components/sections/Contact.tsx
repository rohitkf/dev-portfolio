import { Magnetic } from "@/components/ui/Magnetic"
import { ArrowUpRight, SocialIcon } from "@/components/ui/icons"
import { site, socials } from "@/lib/site"

const MARQUEE = [
  site.openToWork ? "Open to work" : "AI engineer",
  "Generative AI",
  "Machine learning",
  "Full-stack",
]

export function Contact() {
  return (
    <section id="contact" data-scene className="relative pt-20 md:pt-32">
      {/* Decorative band; nothing here that the page does not say elsewhere. */}
      <div aria-hidden="true" className="overflow-hidden py-6">
        <div data-scroll-x="-12">
          <div className="flex w-max animate-marquee">
            {[0, 1].map((copy) => (
              <ul key={copy} className="flex shrink-0">
                {MARQUEE.map((phrase) => (
                  <li
                    key={phrase}
                    className="flex items-center font-display text-[clamp(2.5rem,8vw,7rem)] leading-none font-medium tracking-[-0.045em] whitespace-nowrap text-bone/90"
                  >
                    {phrase}
                    <span className="mx-[0.45em] inline-block size-[0.22em] rounded-full bg-linear-to-tr from-ember to-uv" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>

      <div className="wrap flex min-h-[78svh] flex-col items-center justify-center py-24 text-center">
        <h2
          data-split
          className="max-w-[15ch] font-display text-[clamp(2.2rem,6.4vw,6rem)] leading-[1.04] font-medium tracking-[-0.045em] text-balance"
        >
          Got a problem, a dataset or an idea?
        </h2>
        <p data-reveal className="mt-6 max-w-md text-lg text-pretty text-haze">
          {site.openToWork
            ? "I'm open to work and reply to every message."
            : "Agents, machine learning or the web: I'm happy to talk, and I reply to every message."}
        </p>
        <div data-reveal className="mt-10">
          <Magnetic strength={0.3}>
            <a
              href={`mailto:${site.email}`}
              className="button button-solid px-8 py-5 text-base"
            >
              {site.email}
              <ArrowUpRight />
            </a>
          </Magnetic>
        </div>
      </div>

      <footer className="wrap pb-12 md:pb-20">
        <span data-draw className="block h-px w-full bg-line" />
        <div className="flex flex-col gap-8 pt-8 md:flex-row md:items-center md:justify-between">
          <ul data-reveal-group className="flex flex-wrap gap-x-7 gap-y-3">
            {socials.map((social) => (
              <li key={social.id} data-reveal-item>
                <a
                  href={social.href}
                  {...(social.id === "email"
                    ? {}
                    : { target: "_blank", rel: "noopener noreferrer" })}
                  className="link-underline inline-flex items-center gap-2.5 text-sm font-medium"
                >
                  <SocialIcon id={social.id} className="text-lg" />
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="label text-haze">© {site.name} · Made with love</p>
        </div>
      </footer>
    </section>
  )
}
