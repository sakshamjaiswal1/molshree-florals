"use client"

import { FormEvent, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { BouquetActions } from "@/components/bouquet-actions"
import { useShop } from "@/components/shop-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  arrangements,
  bouquets,
  formatInr,
  houses,
  occasions,
  type Arrangement,
  type Occasion,
} from "@/lib/catalog"

export function HomePage() {
  return (
    <main>
      <Hero />
      <OccasionStrip />
      <HouseSection />
      <BouquetSection />
      <CustomStudio />
      <CardSection />
      <HowItWorks />
    </main>
  )
}

function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl md:min-h-[40rem] md:grid-cols-2 lg:min-h-[calc(100vh-7.75rem)]">
      <div className="relative order-1 min-h-[72vw] md:order-2 md:min-h-full">
        <Image
          src="/flowers/hero.jpg"
          alt="A mixed bouquet of peach roses, cream roses, berries, and eucalyptus"
          fill
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="order-2 flex flex-col justify-center px-5 py-10 sm:px-8 md:order-1 md:px-10 lg:px-14 lg:py-16">
        <p className="text-xs tracking-[0.28em] text-crimson uppercase">For every occasion</p>
        <h1 className="mt-3 font-heading text-[2.6rem] leading-[1.02] text-balance sm:text-5xl lg:text-6xl">
          Mixed flowers, tied for the day you’re marking.
        </h1>
        <p className="mt-5 max-w-md text-base leading-relaxed text-foreground/80 sm:text-lg">
          Eight bouquets from ₹599 to ₹1,599. Loose stems, crochet flowers, single stems, and a
          piece designed only for you. A handwritten card comes with every order.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button
            nativeButton={false}
            render={<Link href="/bouquets" />}
            className="h-12 rounded-full px-6 text-base"
          >
            Shop the eight
          </Button>
          <Button
            variant="secondary"
            nativeButton={false}
            render={<a href="#custom" />}
            className="h-12 rounded-full px-6 text-base"
          >
            Design your own
          </Button>
        </div>
        <dl className="mt-10 grid grid-cols-3 gap-3 border-t border-border pt-6 text-sm">
          <div>
            <dt className="text-muted-foreground">Bouquets</dt>
            <dd className="font-heading text-2xl">8</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Starts</dt>
            <dd className="font-heading text-2xl">₹599</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Card</dt>
            <dd className="font-heading text-2xl">Free</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

function OccasionStrip() {
  const { occasion, setOccasion } = useShop()

  function choose(next: Occasion | "All") {
    setOccasion(next)
    document.getElementById("bouquets")?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <section id="occasions" className="scroll-mt-28 border-y border-border bg-card/70">
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-heading text-3xl sm:text-4xl">What the flowers are for</h2>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">
              Birthdays, weddings, anniversaries, sympathy, festivals, a same-day gift, or a stem
              that arrives every week. Pick a day and the eight rearrange themselves.
            </p>
          </div>
        </div>
        <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
          <OccasionChip active={occasion === "All"} onClick={() => choose("All")}>
            All eight
          </OccasionChip>
          {occasions.map((item) => (
            <OccasionChip key={item} active={occasion === item} onClick={() => choose(item)}>
              {item}
            </OccasionChip>
          ))}
        </div>
      </div>
    </section>
  )
}

function OccasionChip({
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

function HouseSection() {
  const { setArrangement } = useShop()
  const router = useRouter()

  return (
    <section id="house" className="scroll-mt-28 mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:py-20">
      <h2 className="font-heading text-4xl sm:text-5xl">What Molshree sells</h2>
      <p className="mt-3 max-w-2xl text-foreground/80">
        The eight bouquets have their own page. Loose flowers, crochet flowers, single stems, and
        fully custom pieces are ordered through the studio — the shop pages for those come next.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {houses.map((house, index) => (
          <article
            key={house.id}
            className={`flex flex-col ${index === 0 ? "sm:col-span-2 lg:row-span-2" : ""}`}
          >
            <button
              type="button"
              className="group flex h-full flex-col text-left"
              onClick={() => {
                if (house.arrangement === "Bouquet") {
                  router.push("/bouquets")
                  return
                }
                setArrangement(house.arrangement)
                document.getElementById("custom")?.scrollIntoView({ behavior: "smooth" })
              }}
            >
              <div
                className={`relative overflow-hidden rounded-[1.6rem] bg-accent ${
                  index === 0 ? "aspect-[4/5] sm:aspect-[5/4] lg:aspect-auto lg:min-h-full lg:flex-1" : "aspect-[4/5]"
                }`}
              >
                <Image
                  src={house.image}
                  alt={house.imageAlt}
                  fill
                  sizes={index === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                  className="object-cover object-center transition duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <h3 className="mt-4 font-heading text-2xl">{house.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{house.detail}</p>
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}

function BouquetSection() {
  const { occasion, setOccasion } = useShop()
  const visible =
    occasion === "All" ? bouquets : bouquets.filter((bouquet) => bouquet.occasions.includes(occasion))

  return (
    <section id="bouquets" className="scroll-mt-28 bg-[#f7efe8] py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs tracking-[0.24em] text-crimson uppercase">The eight</p>
            <h2 className="mt-2 font-heading text-4xl sm:text-5xl">Bouquets in the house</h2>
          </div>
          <div className="flex flex-col items-start gap-3 sm:items-end">
            <p className="max-w-sm text-sm text-muted-foreground sm:text-right">
              {occasion === "All"
                ? "Classic size is the price shown. Petite and Statement change it. The card is always included."
                : `Showing ${visible.length} for ${occasion}.`}
            </p>
            <Link href="/bouquets" className="text-sm underline decoration-lime decoration-2 underline-offset-4">
              Open the bouquet page
            </Link>
          </div>
        </div>
        {visible.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-border bg-card px-6 py-12 text-center">
            <p className="font-heading text-3xl">Nothing tagged for that day.</p>
            <Button
              type="button"
              variant="secondary"
              className="mt-4 h-10 rounded-full px-4"
              onClick={() => setOccasion("All")}
            >
              Show all eight
            </Button>
          </div>
        ) : (
          <ul className="mt-8 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {visible.map((bouquet) => (
              <li key={bouquet.id} className="flex h-full">
                <article className="group flex h-full w-full flex-col">
                  <Link href={`/bouquets/${bouquet.id}`} className="flex flex-1 flex-col text-left">
                    <div className="relative aspect-[4/5] shrink-0 overflow-hidden rounded-[1.6rem] bg-accent">
                      <Image
                        src={bouquet.image}
                        alt={bouquet.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition duration-700 group-hover:scale-[1.04]"
                      />
                    </div>
                    <h3 className="mt-4 font-heading text-[1.7rem] leading-none">{bouquet.name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{bouquet.flowers}</p>
                  </Link>
                  <p className="mt-auto pt-3 font-medium text-crimson">{formatInr(bouquet.price)}</p>
                  <BouquetActions bouquet={bouquet} />
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

function CustomStudio() {
  const { arrangement, setArrangement } = useShop()
  const [name, setName] = useState("")
  const [budget, setBudget] = useState("₹599–₹1,599")
  const [note, setNote] = useState("")
  const [cardMessage, setCardMessage] = useState("")
  const [error, setError] = useState("")
  const [sent, setSent] = useState(false)

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (name.trim().length < 2) {
      setError("Add the name we should put on the order.")
      return
    }
    if (note.trim().length < 8) {
      setError("Tell us a little more about the flowers — colour, count, or the occasion.")
      return
    }
    setError("")
    setSent(true)
  }

  return (
    <section id="custom" className="scroll-mt-28 mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:py-20">
      <div>
        <p className="text-xs tracking-[0.24em] text-crimson uppercase">The studio</p>
        <h2 className="mt-2 font-heading text-4xl sm:text-5xl">Loose, crochet, single, or entirely yours.</h2>
        <p className="mt-4 text-foreground/80 leading-relaxed">
          The eight bouquets can be sized and wrapped above. Everything else — a handful of loose
          roses, a crochet sprig, one stem, a wedding piece — starts as a note to the studio. The
          complimentary card is part of that note.
        </p>
        <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
          <li>Same-day when the stems are already in the house.</li>
          <li>Weddings and subscriptions described here, confirmed when checkout opens.</li>
          <li>Crochet flowers are made to order, so they need a few days.</li>
        </ul>
      </div>
      <form onSubmit={onSubmit} className="rounded-[1.8rem] bg-card p-5 shadow-[0_20px_60px_rgb(44_36_32_/_0.06)] sm:p-7">
        {sent ? (
          <div>
            <h3 className="font-heading text-3xl">We have the brief, {name.trim()}.</h3>
            <p className="mt-3 text-foreground/80">
              A {arrangement.toLowerCase()} around {budget}
              {cardMessage.trim() ? `, with the card “${cardMessage.trim()}”` : ", with a blank card"}.
              Checkout is the next page we add — this request stays on this screen for now.
            </p>
            <Button
              type="button"
              variant="secondary"
              className="mt-6 h-11 rounded-full px-5"
              onClick={() => setSent(false)}
            >
              Write another
            </Button>
          </div>
        ) : (
          <div className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="studio-name">Your name</Label>
                <Input
                  id="studio-name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="h-11 bg-background"
                  autoComplete="name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="studio-kind">What you want</Label>
                <select
                  id="studio-kind"
                  value={arrangement}
                  onChange={(event) => setArrangement(event.target.value as Arrangement)}
                  className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm"
                >
                  {arrangements.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="studio-budget">Budget</Label>
              <select
                id="studio-budget"
                value={budget}
                onChange={(event) => setBudget(event.target.value)}
                className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm"
              >
                <option>Under ₹599</option>
                <option>₹599–₹1,599</option>
                <option>Above ₹1,599</option>
                <option>You decide</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="studio-note">The flowers</Label>
              <Textarea
                id="studio-note"
                value={note}
                onChange={(event) => setNote(event.target.value)}
                placeholder="Twelve red roses, loose. Or a crochet lily in peach and lime for a desk."
                className="min-h-24 bg-background"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="studio-card">Card message, complimentary</Label>
              <Textarea
                id="studio-card"
                value={cardMessage}
                maxLength={160}
                onChange={(event) => setCardMessage(event.target.value)}
                placeholder="Leave blank and we will send a blank card."
                className="min-h-20 bg-background"
              />
            </div>
            {error && (
              <p className="rounded-2xl bg-accent px-3 py-2 text-sm text-crimson" role="alert">
                {error}
              </p>
            )}
            <Button type="submit" className="h-12 rounded-full text-base">
              Send the brief
            </Button>
          </div>
        )}
      </form>
    </section>
  )
}

function CardSection() {
  const [message, setMessage] = useState("For the Tuesday that felt like a celebration.")

  return (
    <section id="card" className="scroll-mt-28 bg-crimson text-primary-foreground">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
        <div>
          <p className="text-xs tracking-[0.24em] text-lime uppercase">Included</p>
          <h2 className="mt-2 font-heading text-4xl sm:text-5xl">The card is not an extra.</h2>
          <p className="mt-4 max-w-md text-primary-foreground/85 leading-relaxed">
            Every bouquet leaves with a card. Write it when you customise a bunch, or in the studio
            if the flowers are loose, crochet, single, or custom. Blank is allowed — some people
            like to finish the sentence themselves.
          </p>
          <Button
            variant="secondary"
            nativeButton={false}
            render={<Link href="/bouquets" />}
            className="mt-6 h-11 rounded-full px-5"
          >
            Write one on a bouquet
          </Button>
        </div>
        <div className="mx-auto w-full max-w-md">
          <label htmlFor="card-preview" className="mb-2 block text-sm text-primary-foreground/80">
            Try a line. The one that ships is saved with the bouquet.
          </label>
          <Textarea
            id="card-preview"
            value={message}
            maxLength={160}
            onChange={(event) => setMessage(event.target.value)}
            className="mb-4 min-h-16 border-white/20 bg-white/10 text-primary-foreground placeholder:text-primary-foreground/50"
          />
          <div className="rotate-[-1.5deg] rounded-sm bg-[#fffaf4] px-8 py-10 text-[#2c2420] shadow-2xl">
            <p className="text-[0.65rem] tracking-[0.28em] text-crimson uppercase">Molshree Florals</p>
            <p className="mt-6 min-h-24 font-heading text-3xl leading-snug">
              {message.trim() || "A blank card, ready for your handwriting."}
            </p>
            <p className="mt-8 text-sm text-muted-foreground">With the flowers.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function HowItWorks() {
  const steps = [
    {
      title: "Choose",
      body: "One of the eight, or a loose, crochet, single, or custom brief.",
    },
    {
      title: "Make it yours",
      body: "Size, wrap, and the complimentary card. Classic is the price on the bunch.",
    },
    {
      title: "Hold it in the bag",
      body: "See every bunch, leave a delivery address, and sign in if you want that address kept under your name.",
    },
  ]

  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6 lg:py-20">
      <h2 className="font-heading text-4xl">How an order starts</h2>
      <ol className="mt-8 grid gap-4 md:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title} className="rounded-[1.6rem] bg-card p-6">
            <span className="font-heading text-4xl text-[#7d9328]">0{index + 1}</span>
            <h3 className="mt-3 font-heading text-2xl">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

