import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = { title: "Page not found" }

export default function NotFound() {
  return (
    <section className="wrap flex min-h-svh flex-col justify-center">
      <p className="label text-haze">Error 404 · outlier detected</p>
      <h1 className="mt-6 max-w-[14ch] font-display text-[clamp(2.4rem,7.4vw,7.25rem)] leading-[1.02] font-medium tracking-[-0.045em]">
        This page is off the <span className="text-gradient">chart</span>.
      </h1>
      <p className="mt-8 max-w-md text-lg text-haze">
        The address doesn&apos;t match anything on this site. It may have moved,
        or the link may be mistyped.
      </p>
      <div className="mt-10">
        <Link href="/" className="button button-solid">
          Go to the homepage
        </Link>
      </div>
    </section>
  )
}
