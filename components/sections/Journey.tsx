import clsx from "clsx"
import { ArrowUpRight } from "@/components/ui/icons"
import { journey } from "@/lib/content"

export function Journey() {
  return (
    <section id="journey" data-scene className="wrap py-28 md:py-40">
      <h2
        data-split
        className="max-w-[14ch] font-display text-[clamp(2rem,5.2vw,4.75rem)] leading-[1.05] font-medium tracking-[-0.04em]"
      >
        My journey so far
      </h2>

      <ol className="mt-14 md:mt-24 md:max-w-[74%]">
        {journey.map((entry) => {
          const next = entry.kind === "Next"
          const Row = next ? "a" : "div"
          return (
            <li key={entry.org} className="group">
              <span data-draw className="block h-px w-full bg-line" />
              <Row
                {...(next ? { href: "#contact" } : {})}
                data-reveal
                className="grid items-baseline gap-x-8 gap-y-2 py-7 transition-[padding] duration-500 ease-(--ease-out-expo) md:grid-cols-[8rem_1fr_auto] md:py-9 md:group-hover:pl-4"
              >
                <span className="label text-haze">{entry.period}</span>
                <span>
                  <span
                    className={clsx(
                      "block font-display text-[clamp(1.3rem,2.6vw,2.25rem)] leading-tight font-medium tracking-[-0.035em] text-balance",
                      next && "text-gradient"
                    )}
                  >
                    {entry.org}
                  </span>
                  <span className="mt-2 block font-medium">{entry.role}</span>
                  {entry.note && (
                    <span className="mt-2 block max-w-xl text-[0.9375rem] text-pretty text-haze">
                      {entry.note}
                    </span>
                  )}
                </span>
                <span className="flex items-center gap-2 label text-haze max-md:mt-1">
                  {next ? (
                    <>
                      Open to work
                      <ArrowUpRight className="text-base text-bone transition-transform duration-500 ease-(--ease-out-expo) group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </>
                  ) : (
                    <>
                      {entry.kind} · {entry.place}
                    </>
                  )}
                </span>
              </Row>
            </li>
          )
        })}
        <li aria-hidden="true">
          <span data-draw className="block h-px w-full bg-line" />
        </li>
      </ol>
    </section>
  )
}
