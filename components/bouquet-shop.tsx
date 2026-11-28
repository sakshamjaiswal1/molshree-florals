"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { BouquetActions } from "@/components/bouquet-actions"
import { formatInr, bouquets, occasions, type Occasion } from "@/lib/catalog"

export function BouquetShop({ initial }: { initial: Occasion | "All" }) {
  const router = useRouter()
  const [occasion, setOccasion] = useState<Occasion | "All">(initial)
  const visible =
    occasion === "All" ? bouquets : bouquets.filter((bouquet) => bouquet.occasions.includes(occasion))

  function choose(next: Occasion | "All") {
    setOccasion(next)
    router.replace(next === "All" ? "/bouquets" : `/bouquets?occasion=${encodeURIComponent(next)}`, {
      scroll: false,
    })
  }

  return (
    <main className="mx-auto max-w-6xl px-5 py-10 sm:px-6 lg:py-14">
      <p className="text-xs tracking-[0.24em] text-crimson uppercase">The eight</p>
      <h1 className="mt-2 font-heading text-4xl sm:text-6xl">Bouquets</h1>
      <p className="mt-4 max-w-2xl text-foreground/80 leading-relaxed">
        Add a bunch to the cart, or buy it now. That uses Classic size, peach tissue, and a blank card.
        Open the bunch if you want a different size, wrap, or message.
      </p>

      <div className="mt-8 flex gap-2 overflow-x-auto pb-1">
        <FilterChip active={occasion === "All"} onClick={() => choose("All")}>
          All eight
        </FilterChip>
        {occasions.map((item) => (
          <FilterChip key={item} active={occasion === item} onClick={() => choose(item)}>
            {item}
          </FilterChip>
        ))}
      </div>

      <p className="mt-6 text-sm text-muted-foreground">
        {occasion === "All"
          ? "All eight are in the house."
          : `Showing ${visible.length} for ${occasion}.`}
      </p>

      {visible.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-border bg-card px-6 py-12 text-center">
          <p className="font-heading text-3xl">Nothing tagged for that day.</p>
          <button
            type="button"
            className="mt-4 rounded-full bg-secondary px-4 py-2 text-sm text-secondary-foreground"
            onClick={() => choose("All")}
          >
            Show all eight
          </button>
        </div>
      ) : (
        <ul className="mt-8 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((bouquet) => (
            <li key={bouquet.id} className="flex h-full flex-col">
              <Link href={`/bouquets/${bouquet.id}`} className="group flex flex-1 flex-col">
                <div className="relative aspect-[4/5] shrink-0 overflow-hidden rounded-[1.6rem] bg-accent">
                  <Image
                    src={bouquet.image}
                    alt={bouquet.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <h2 className="mt-4 font-heading text-[1.7rem] leading-none">{bouquet.name}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{bouquet.flowers}</p>
              </Link>
              <p className="mt-auto pt-3 font-medium text-crimson">{formatInr(bouquet.price)}</p>
              <BouquetActions bouquet={bouquet} />
            </li>
          ))}
        </ul>
      )}

    </main>
  )
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: string
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`shrink-0 rounded-full px-4 py-2 text-sm transition-colors ${
        active ? "bg-crimson text-primary-foreground" : "bg-accent text-foreground hover:bg-peach"
      }`}
    >
      {children}
    </button>
  )
}
