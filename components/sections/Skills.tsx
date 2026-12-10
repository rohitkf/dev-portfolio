import Image from "next/image"
import { skillClusters } from "@/lib/content"

export function Skills() {
  return (
    <section id="skills" data-scene className="wrap py-28 md:py-40">
      <h2
        data-split
        className="max-w-[14ch] font-display text-[clamp(2rem,5.2vw,4.75rem)] leading-[1.05] font-medium tracking-[-0.04em]"
      >
        What I work with
      </h2>

      <div className="mt-14 md:mt-24">
        {skillClusters.map((cluster) => (
          <div key={cluster.id}>
            <span data-draw className="block h-px w-full bg-line" />
            <div
              data-reveal-group
              className="grid gap-5 py-8 md:grid-cols-[16rem_1fr] md:gap-10 md:py-10"
            >
              <h3
                data-reveal-item
                className="flex items-center gap-3 label md:pt-4"
              >
                <span
                  className="size-2 rounded-full"
                  style={{ backgroundColor: cluster.color }}
                />
                {cluster.label}
              </h3>
              <ul className="flex flex-wrap gap-2.5 md:gap-3">
                {cluster.skills.map((skill) => (
                  <li
                    key={skill.name}
                    data-reveal-item
                    className="flex items-center gap-3 rounded-full border border-line bg-ink/70 py-1.5 pr-5 pl-1.5 backdrop-blur-sm transition-[border-color,translate] duration-500 ease-(--ease-out-expo) hover:-translate-y-1 hover:border-bone/45"
                  >
                    {skill.icon ? (
                      <span className="grid size-9 place-items-center rounded-full bg-bone">
                        <Image
                          src={`/tech/${skill.icon}.svg`}
                          alt=""
                          width={20}
                          height={20}
                          className="size-5"
                        />
                      </span>
                    ) : (
                      // No logo on file: a dot in the cluster colour instead.
                      <span className="grid size-9 place-items-center rounded-full border border-line">
                        <span
                          className="size-2 rounded-full"
                          style={{ backgroundColor: cluster.color }}
                        />
                      </span>
                    )}
                    <span className="text-[0.9375rem] font-medium">
                      {skill.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
        <span data-draw className="block h-px w-full bg-line" />
      </div>
    </section>
  )
}
