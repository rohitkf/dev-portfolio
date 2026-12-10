import { Magnetic } from "@/components/ui/Magnetic"
import { ArrowDown } from "@/components/ui/icons"
import { site } from "@/lib/site"

export function Hero() {
  return (
    <section
      id="top"
      data-scene
      className="relative wrap flex min-h-svh flex-col justify-end pt-28 pb-24 md:pb-28"
    >
      <p data-intro="fade" className="mb-6 label text-haze md:mb-8">
        {site.name} — {site.role}, {site.location}
      </p>

      <h1
        data-intro="split"
        className="max-w-[16ch] font-display text-[clamp(2.4rem,7.4vw,7.25rem)] leading-[1.02] font-medium tracking-[-0.045em] text-balance"
      >
        I build AI <span className="text-gradient">agents</span> and the
        products around them.
      </h1>

      <div className="mt-10 flex flex-col gap-8 md:mt-14 md:flex-row md:items-end md:justify-between">
        <p data-intro="fade" className="max-w-md text-lg text-pretty text-haze">
          Generative AI and machine learning for financial services, from
          someone who spent years shipping the frontend and backend too.
        </p>

        <div data-intro="fade" className="flex flex-wrap items-center gap-3">
          <Magnetic>
            <a href="#contact" className="button button-solid">
              Get in touch
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={site.cvPath}
              download="Rohit-Kochikkat-Francis-CV.pdf"
              className="button"
            >
              Download CV
              <ArrowDown />
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  )
}
