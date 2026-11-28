"use client"

import Image from "next/image"
import Link from "next/link"
import { BouquetActions } from "@/components/bouquet-actions"
import { BouquetOptions } from "@/components/bouquet-options"
import { formatInr, type Bouquet } from "@/lib/catalog"

export function BouquetDetail({ bouquet, others }: { bouquet: Bouquet; others: Bouquet[] }) {
  return (
    <main>
      <article className="mx-auto grid max-w-6xl gap-8 px-5 py-8 sm:px-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12 lg:py-12">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.8rem] bg-accent lg:sticky lg:top-28 lg:self-start">
          <Image
            src={bouquet.image}
            alt={bouquet.imageAlt}
            fill
            priority
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col">
          <Link href="/bouquets" className="text-sm text-muted-foreground hover:text-foreground">
            All bouquets
          </Link>
          <p className="mt-4 text-xs tracking-[0.22em] text-crimson uppercase">Bouquet</p>
          <h1 className="mt-2 font-heading text-4xl sm:text-6xl">{bouquet.name}</h1>
          <p className="mt-3 text-lg text-foreground/80">{bouquet.note}</p>
          <p className="mt-2 text-sm text-muted-foreground">{bouquet.flowers}</p>
          <p className="mt-4 font-heading text-3xl text-crimson">{formatInr(bouquet.price)}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {bouquet.occasions.map((occasion) => (
              <li key={occasion}>
                <Link
                  href={`/bouquets?occasion=${encodeURIComponent(occasion)}`}
                  className="rounded-full bg-accent px-3 py-1 text-sm hover:bg-peach"
                >
                  {occasion}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <BouquetOptions bouquet={bouquet} />
          </div>
        </div>
      </article>

      <section className="border-t border-border bg-[#f7efe8]">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6">
          <h2 className="font-heading text-3xl">The rest of the eight</h2>
          <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {others.map((other) => (
              <li key={other.id} className="flex h-full flex-col">
                <Link href={`/bouquets/${other.id}`} className="group flex flex-1 flex-col">
                  <div className="relative aspect-[4/5] shrink-0 overflow-hidden rounded-2xl bg-accent">
                    <Image
                      src={other.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 20vw, 50vw"
                      className="object-cover transition duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <p className="mt-2 font-heading text-xl leading-tight">{other.name}</p>
                </Link>
                <p className="mt-auto pt-1 text-sm text-crimson">{formatInr(other.price)}</p>
                <BouquetActions bouquet={other} compact />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}
