import Link from "next/link"
import { occasions } from "@/lib/catalog"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-6 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <p className="font-heading text-4xl">Molshree Florals</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Bouquets, loose flowers, crochet flowers, and single stems — for the occasion, or for
            no occasion at all.
          </p>
        </div>
        <div>
          <p className="text-xs tracking-[0.22em] text-crimson uppercase">The shop</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link className="hover:underline" href="/">
                Home
              </Link>
            </li>
            <li>
              <Link className="hover:underline" href="/bouquets">
                Bouquets
              </Link>
            </li>
            <li>
              <Link className="hover:underline" href="/bag">
                Your bag
              </Link>
            </li>
            <li>
              <Link className="hover:underline" href="/#custom">
                Studio
              </Link>
            </li>
            <li>
              <Link className="hover:underline" href="/#card">
                The card
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs tracking-[0.22em] text-crimson uppercase">Occasions</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {occasions.map((item) => (
              <li key={item}>
                <Link
                  href={`/bouquets?occasion=${encodeURIComponent(item)}`}
                  className="inline-block rounded-full bg-accent px-3 py-1 text-sm hover:bg-peach"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="border-t border-border px-5 py-4 text-center text-xs text-muted-foreground">
        Flower photographs from Unsplash.
      </p>
    </footer>
  )
}
