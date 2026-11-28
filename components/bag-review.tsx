"use client"

import { FormEvent, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useShop } from "@/components/shop-context"
import {
  saveAddress,
  saveOrder,
  tidyAddress,
  useAccountState,
  validateAddress,
  type Address,
  type Order,
} from "@/lib/account"
import { formatInr, sizeLabel, wrapLabel } from "@/lib/catalog"

export function BagReview() {
  const { account } = useAccountState()
  return <BagReviewBody key={account?.id ?? "guest"} />
}

function BagReviewBody() {
  const { bag, setQuantity, removeItem, clearBag, setAuthOpen } = useShop()
  const { account, address: saved, lastOrder } = useAccountState()
  const [address, setAddress] = useState<Address>(saved)
  const [error, setError] = useState("")
  const [note, setNote] = useState("")
  const [receipt, setReceipt] = useState<Order | null>(null)
  const count = bag.reduce((sum, item) => sum + item.quantity, 0)
  const total = bag.reduce((sum, item) => sum + item.price * item.quantity, 0)

  function update(partial: Partial<Address>) {
    const next = { ...address, ...partial }
    setAddress(next)
    saveAddress(next)
    setError("")
    setNote("")
  }

  function onSave(event: FormEvent) {
    event.preventDefault()
    const problem = validateAddress(address)
    if (problem) {
      setError(problem)
      setNote("")
      return
    }
    const tidy = tidyAddress(address)
    setAddress(tidy)
    saveAddress(tidy)
    setNote(account ? `Saved for ${account.name}.` : "Saved in this browser.")
  }

  function onRequest() {
    const problem = validateAddress(address)
    if (problem) {
      setError(problem)
      setNote("")
      return
    }
    if (bag.length === 0) {
      setError("Add at least one bouquet before requesting delivery.")
      return
    }
    const tidy = tidyAddress(address)
    const order: Order = {
      id: `MF-${crypto.randomUUID().slice(0, 4).toUpperCase()}`,
      at: new Date().toISOString(),
      lines: bag.map((item) => ({
        name: item.name,
        image: item.image,
        size: item.size,
        wrap: item.wrap,
        cardMessage: item.cardMessage,
        price: item.price,
        quantity: item.quantity,
      })),
      address: tidy,
      email: account?.email ?? null,
      total,
    }
    saveAddress(tidy)
    saveOrder(order)
    clearBag()
    setReceipt(order)
  }

  if (receipt) {
    return <Receipt order={receipt} onSignIn={() => setAuthOpen(true)} />
  }

  return (
    <main className="mx-auto max-w-6xl px-5 py-10 sm:px-6 lg:py-14">
      <p className="text-xs tracking-[0.24em] text-crimson uppercase">The bag</p>
      <h1 className="mt-2 font-heading text-4xl sm:text-6xl">What you’re sending</h1>
      <p className="mt-4 max-w-2xl text-foreground/80 leading-relaxed">
        {count === 0
          ? "Nothing is waiting yet. Tick a few bouquets, or open one to choose the size, wrap, and card."
          : `${count} ${count === 1 ? "bunch" : "bunches"} in the bag. Leave the address, and sign in if you want it kept under your name.`}
      </p>

      {bag.length === 0 && lastOrder && <LastRequest order={lastOrder} />}

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-start">
        <section>
          {bag.length === 0 ? (
            <div className="rounded-[1.8rem] border border-dashed border-border bg-card px-6 py-14 text-center">
              <p className="font-heading text-3xl">The bag is empty.</p>
              <Button
                type="button"
                className="mt-5 h-11 rounded-full px-5"
                nativeButton={false}
                render={<Link href="/bouquets" />}
              >
                Choose bouquets
              </Button>
            </div>
          ) : (
            <ul className="flex flex-col gap-4">
              {bag.map((item) => (
                <li key={item.id} className="flex gap-4 rounded-[1.6rem] bg-card p-3 sm:p-4">
                  <span className="relative size-24 shrink-0 overflow-hidden rounded-2xl sm:size-28">
                    <Image src={item.image} alt="" fill sizes="112px" className="object-cover" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="font-heading text-2xl leading-none">{item.name}</h2>
                      <p className="font-medium text-crimson">{formatInr(item.price * item.quantity)}</p>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {item.quantity} × {sizeLabel(item.size)} · {wrapLabel(item.wrap)} · {formatInr(item.price)} each
                    </p>
                    <p className="mt-2 text-sm leading-snug">
                      {item.cardMessage ? `Card: “${item.cardMessage}”` : "Card included, left blank."}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <div className="inline-flex items-center rounded-full border border-border">
                        <button
                          type="button"
                          className="size-9 text-lg leading-none"
                          aria-label={`Fewer ${item.name}`}
                          onClick={() => setQuantity(item.id, item.quantity - 1)}
                        >
                          −
                        </button>
                        <span className="w-6 text-center text-sm tabular-nums">{item.quantity}</span>
                        <button
                          type="button"
                          className="size-9 text-lg leading-none"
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
        </section>

        <aside className="rounded-[1.8rem] bg-card p-5 sm:p-6 lg:sticky lg:top-28">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="font-heading text-3xl">Delivery</h2>
            <p className="font-heading text-3xl text-crimson">{formatInr(total)}</p>
          </div>
          {account ? (
            <p className="mt-2 text-sm text-muted-foreground">
              Signed in as {account.name}. The address stays with this account in this browser.
            </p>
          ) : (
            <p className="mt-2 text-sm text-muted-foreground">
              You can send the address without an account.{" "}
              <button
                type="button"
                className="underline underline-offset-4"
                onClick={() => setAuthOpen(true)}
              >
                Sign up or log in
              </button>{" "}
              to keep it under your name.
            </p>
          )}

          <form onSubmit={onSave} className="mt-5 grid gap-4">
            <div className="space-y-2">
              <Label htmlFor="delivery-name">Name on the delivery</Label>
              <Input
                id="delivery-name"
                value={address.name}
                onChange={(event) => update({ name: event.target.value })}
                autoComplete="name"
                className="h-11 bg-background"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="delivery-phone">Mobile</Label>
              <Input
                id="delivery-phone"
                inputMode="tel"
                value={address.phone}
                onChange={(event) => update({ phone: event.target.value })}
                autoComplete="tel"
                placeholder="10-digit mobile"
                className="h-11 bg-background"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="delivery-line">Address</Label>
              <Textarea
                id="delivery-line"
                value={address.line}
                onChange={(event) => update({ line: event.target.value })}
                autoComplete="street-address"
                placeholder="House, street, area"
                className="min-h-20 bg-background"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="delivery-city">City</Label>
                <Input
                  id="delivery-city"
                  value={address.city}
                  onChange={(event) => update({ city: event.target.value })}
                  autoComplete="address-level2"
                  className="h-11 bg-background"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="delivery-pin">PIN code</Label>
                <Input
                  id="delivery-pin"
                  inputMode="numeric"
                  value={address.pin}
                  onChange={(event) => update({ pin: event.target.value })}
                  autoComplete="postal-code"
                  className="h-11 bg-background"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="delivery-note">Note for the rider</Label>
              <Textarea
                id="delivery-note"
                value={address.note}
                maxLength={160}
                onChange={(event) => update({ note: event.target.value })}
                placeholder="Gate, floor, or a time that suits. Optional."
                className="min-h-16 bg-background"
              />
            </div>
            {error && (
              <p className="rounded-2xl bg-accent px-3 py-2 text-sm text-crimson" role="alert">
                {error}
              </p>
            )}
            {note && <p className="text-sm text-foreground/80">{note}</p>}
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button type="submit" variant="secondary" className="h-11 rounded-full px-5">
                Save address
              </Button>
              <Button
                type="button"
                className="h-11 rounded-full px-5"
                disabled={bag.length === 0}
                onClick={onRequest}
              >
                Request delivery
              </Button>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Payment is not taken here. The flowers, the cards, and this address stay in this browser.
            </p>
          </form>
        </aside>
      </div>
    </main>
  )
}

function LastRequest({ order }: { order: Order }) {
  return (
    <p className="mt-6 rounded-2xl bg-card px-4 py-3 text-sm text-muted-foreground">
      Last request {order.id} · {order.lines.reduce((sum, line) => sum + line.quantity, 0)} bunches to{" "}
      {order.address.city} · {formatWhen(order.at)}
    </p>
  )
}

function Receipt({ order, onSignIn }: { order: Order; onSignIn: () => void }) {
  return (
    <main className="mx-auto max-w-3xl px-5 py-12 sm:px-6 lg:py-16">
      <p className="text-xs tracking-[0.24em] text-crimson uppercase">{order.id}</p>
      <h1 className="mt-2 font-heading text-4xl sm:text-6xl">We have the flowers and the address.</h1>
      <p className="mt-4 text-foreground/80">
        Requested {formatWhen(order.at)}. Payment is not taken on this page — the request stays in this browser.
      </p>
      <ul className="mt-8 flex flex-col gap-3">
        {order.lines.map((line, index) => (
          <li key={`${line.name}-${line.size}-${index}`} className="flex items-center justify-between gap-4 rounded-2xl bg-card px-4 py-3">
            <span>
              <span className="font-heading text-xl">{line.name}</span>
              <span className="mt-1 block text-sm text-muted-foreground">
                {line.quantity} × {sizeLabel(line.size)} · {wrapLabel(line.wrap)}
              </span>
            </span>
            <span className="text-crimson">{formatInr(line.price * line.quantity)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 rounded-[1.6rem] bg-card p-5">
        <p className="text-xs tracking-[0.22em] text-crimson uppercase">Deliver to</p>
        <p className="mt-2 font-heading text-2xl">{order.address.name}</p>
        <p className="mt-2 text-sm leading-relaxed text-foreground/80">
          {order.address.line}, {order.address.city} {order.address.pin}
          <br />
          {order.address.phone}
          {order.address.note ? ` · ${order.address.note}` : ""}
        </p>
        <p className="mt-4 font-heading text-3xl">{formatInr(order.total)}</p>
      </div>
      {order.email ? (
        <p className="mt-6 text-sm text-muted-foreground">Signed in as {order.email}.</p>
      ) : (
        <p className="mt-6 text-sm text-muted-foreground">
          This request is not tied to an account.{" "}
          <button type="button" className="underline underline-offset-4" onClick={onSignIn}>
            Sign up or log in
          </button>{" "}
          if you want the address kept under your name.
        </p>
      )}
      <Button
        type="button"
        className="mt-6 h-11 rounded-full px-5"
        nativeButton={false}
        render={<Link href="/bouquets" />}
      >
        Add more flowers
      </Button>
    </main>
  )
}

function formatWhen(iso: string) {
  const formatted = new Date(iso).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  })
  return `${formatted} IST`
}
