"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { useShop } from "@/components/shop-context"
import { formatInr, searchCatalog } from "@/lib/catalog"

export function SearchDialog() {
  const { searchOpen, setSearchOpen, setArrangement } = useShop()
  const [query, setQuery] = useState("")
  const hits = useMemo(() => searchCatalog(query), [query])

  return (
    <Dialog
      open={searchOpen}
      onOpenChange={(open) => {
        setSearchOpen(open)
        if (!open) setQuery("")
      }}
    >
      <DialogContent className="gap-0 overflow-hidden p-0 sm:max-w-xl">
        <DialogHeader className="gap-3 border-b border-border px-4 pt-4 pr-12 pb-4">
          <DialogTitle className="font-heading text-2xl">Search the house</DialogTitle>
          <DialogDescription>
            Look through the eight bouquets, or ask for loose stems, crochet, and single flowers.
          </DialogDescription>
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Peach, wedding, crochet, rose…"
              aria-label="Search flowers"
              className="h-11 pl-9"
            />
          </div>
        </DialogHeader>
        <ul className="max-h-[55vh] overflow-y-auto p-2">
          {hits.length === 0 ? (
            <li className="px-3 py-10 text-center text-sm text-muted-foreground">
              Nothing under that name yet. Try peach, rose, wedding, or crochet.
            </li>
          ) : (
            hits.map((hit) =>
              hit.type === "bouquet" ? (
                <li key={hit.bouquet.id}>
                  <Link
                    href={`/bouquets/${hit.bouquet.id}`}
                    className="flex w-full items-center gap-3 rounded-2xl p-2 text-left hover:bg-accent"
                    onClick={() => {
                      setSearchOpen(false)
                      setQuery("")
                    }}
                  >
                    <span className="relative size-16 shrink-0 overflow-hidden rounded-xl">
                      <Image
                        src={hit.bouquet.image}
                        alt=""
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-heading text-lg leading-tight">
                        {hit.bouquet.name}
                      </span>
                      <span className="block truncate text-sm text-muted-foreground">
                        {hit.bouquet.flowers}
                      </span>
                    </span>
                    <span className="ml-auto text-sm font-medium text-crimson">
                      {formatInr(hit.bouquet.price)}
                    </span>
                  </Link>
                </li>
              ) : (
                <li key={hit.arrangement}>
                  <Link
                    href="/#custom"
                    className="block rounded-2xl p-3 hover:bg-accent"
                    onClick={() => {
                      setArrangement(hit.arrangement)
                      setSearchOpen(false)
                      setQuery("")
                    }}
                  >
                    <span className="block font-heading text-lg">{hit.title}</span>
                    <span className="block text-sm text-muted-foreground">{hit.detail}</span>
                  </Link>
                </li>
              )
            )
          )}
        </ul>
        <div className="border-t border-border p-3">
          <Button
            type="button"
            variant="secondary"
            className="h-10 w-full rounded-full"
            onClick={() => setSearchOpen(false)}
            nativeButton={false}
            render={<Link href="/bouquets" />}
          >
            Browse all eight bouquets
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
