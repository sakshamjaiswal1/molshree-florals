"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { useShop } from "@/components/shop-context"
import { formatInr, sizeLabel, wrapLabel } from "@/lib/catalog"

export function BagSheet() {
  const { bag, bagOpen, setBagOpen, removeItem, setQuantity } = useShop()
  const count = bag.reduce((sum, item) => sum + item.quantity, 0)
  const total = bag.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <Sheet open={bagOpen} onOpenChange={setBagOpen}>
      <SheetContent className="w-full bg-background data-[side=right]:sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="font-heading text-3xl">Your bag</SheetTitle>
          <SheetDescription>
            {count === 0
              ? "Bouquets you choose will wait here."
              : `${count} ${count === 1 ? "bunch" : "bunches"}, cards included.`}
          </SheetDescription>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto px-4">
          {bag.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-border bg-card px-5 py-10 text-center">
              <p className="font-heading text-2xl">Nothing tied yet.</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Choose a bouquet, set the size and wrap, and write the card.
              </p>
              <Button
                type="button"
                className="mt-5 h-10 rounded-full px-4"
                onClick={() => setBagOpen(false)}
                nativeButton={false}
                render={<Link href="/bouquets" />}
              >
                See the bouquets
              </Button>
            </div>
          ) : (
            <ul className="flex flex-col gap-4">
              {bag.map((item) => (
                <li key={item.id} className="flex gap-3 rounded-3xl bg-card p-3">
                  <span className="relative size-20 shrink-0 overflow-hidden rounded-2xl">
                    <Image src={item.image} alt="" fill sizes="80px" className="object-cover" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-heading text-xl leading-tight">{item.name}</p>
                      <p className="text-sm font-medium text-crimson">{formatInr(item.price * item.quantity)}</p>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {item.quantity} × {sizeLabel(item.size)} · {wrapLabel(item.wrap)}
                    </p>
                    <p className="mt-2 text-sm leading-snug">
                      {item.cardMessage
                        ? `Card: “${item.cardMessage}”`
                        : "Card included, left blank for you."}
                    </p>
                    <div className="mt-2 flex items-center gap-3">
                      <div className="inline-flex items-center rounded-full border border-border">
                        <button
                          type="button"
                          className="size-7 text-base leading-none"
                          aria-label={`Fewer ${item.name}`}
                          onClick={() => setQuantity(item.id, item.quantity - 1)}
                        >
                          −
                        </button>
                        <span className="w-5 text-center text-xs tabular-nums">{item.quantity}</span>
                        <button
                          type="button"
                          className="size-7 text-base leading-none"
                          aria-label={`More ${item.name}`}
                          onClick={() => setQuantity(item.id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        className="text-xs tracking-wide text-muted-foreground uppercase underline underline-offset-4"
                        onClick={() => removeItem(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        {bag.length > 0 && (
          <SheetFooter className="border-t border-border">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-muted-foreground">Subtotal</span>
              <span className="font-heading text-3xl">{formatInr(total)}</span>
            </div>
            <Button
              type="button"
              className="h-11 rounded-full"
              nativeButton={false}
              render={<Link href="/bag" onClick={() => setBagOpen(false)} />}
            >
              Delivery address
            </Button>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Review every bunch, leave an address, and sign in if you want it kept.
            </p>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  )
}
