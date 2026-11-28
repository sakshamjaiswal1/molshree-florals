"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import Link from "next/link"
import { QuantityPicker } from "@/components/quantity-picker"
import { useShop } from "@/components/shop-context"
import {
  formatInr,
  priceFor,
  sizes,
  wraps,
  type Bouquet,
  type SizeId,
  type WrapId,
} from "@/lib/catalog"

const CARD_LIMIT = 160

export function BouquetOptions({ bouquet }: { bouquet: Bouquet }) {
  const router = useRouter()
  const { addItem, setBagOpen, setSelected } = useShop()
  const [size, setSize] = useState<SizeId>("classic")
  const [wrap, setWrap] = useState<WrapId>("peach")
  const [cardMessage, setCardMessage] = useState("")
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const price = priceFor(bouquet.price, size)

  return (
    <div className="flex flex-col gap-5">
      <fieldset>
        <legend className="mb-2 text-sm font-medium">Size</legend>
        <div className="grid grid-cols-3 gap-2">
          {sizes.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={size === option.id}
              onClick={() => {
                setSize(option.id)
                setAdded(false)
              }}
              className={`rounded-2xl border px-2 py-3 text-center transition-colors ${
                size === option.id
                  ? "border-crimson bg-crimson text-primary-foreground"
                  : "border-border bg-card hover:bg-accent"
              }`}
            >
              <span className="block text-sm font-medium">{option.label}</span>
              <span
                className={`mt-1 block text-xs ${size === option.id ? "text-primary-foreground/80" : "text-muted-foreground"}`}
              >
                {option.detail}
              </span>
              <span
                className={`mt-1 block text-sm ${size === option.id ? "text-primary-foreground" : "text-crimson"}`}
              >
                {formatInr(priceFor(bouquet.price, option.id))}
              </span>
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-sm font-medium">Wrap</legend>
        <div className="flex flex-wrap gap-2">
          {wraps.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={wrap === option.id}
              onClick={() => {
                setWrap(option.id)
                setAdded(false)
              }}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm ${
                wrap === option.id
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-card"
              }`}
            >
              <span
                className="size-3 rounded-full border border-black/10"
                style={{ background: option.swatch }}
              />
              {option.label}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="space-y-2">
        <div className="flex items-baseline justify-between gap-3">
          <Label htmlFor={`card-${bouquet.id}`}>Complimentary card</Label>
          <span className="text-xs text-muted-foreground">
            {cardMessage.length}/{CARD_LIMIT}
          </span>
        </div>
        <Textarea
          id={`card-${bouquet.id}`}
          value={cardMessage}
          maxLength={CARD_LIMIT}
          onChange={(event) => {
            setCardMessage(event.target.value)
            setAdded(false)
          }}
          placeholder="For Amma — happy birthday. Leave this blank and the card still goes, ready for your handwriting."
          className="min-h-24 bg-card"
        />
        <p className="text-xs text-muted-foreground">Included with this bouquet. No extra charge.</p>
      </div>

      <QuantityPicker
        name={bouquet.name}
        value={quantity}
        onChange={(next) => {
          setQuantity(next)
          setAdded(false)
        }}
      />

      <div className="mt-auto flex flex-col gap-3 border-t border-border pt-4">
        <p className="font-heading text-3xl text-crimson">{formatInr(price * quantity)}</p>
        <div className="flex flex-col gap-2">
          <Button
            type="button"
            variant="secondary"
            className="h-11 rounded-full px-3"
            onClick={() => {
              addItem({
                bouquetId: bouquet.id,
                name: bouquet.name,
                image: bouquet.image,
                size,
                wrap,
                cardMessage: cardMessage.trim(),
                price,
                quantity,
              })
              setAdded(true)
              setBagOpen(true)
            }}
          >
            Add to cart
          </Button>
          <Button
            type="button"
            className="h-11 rounded-full px-3"
            onClick={() => {
              addItem({
                bouquetId: bouquet.id,
                name: bouquet.name,
                image: bouquet.image,
                size,
                wrap,
                cardMessage: cardMessage.trim(),
                price,
                quantity,
              })
              setSelected(null)
              router.push("/bag")
            }}
          >
            Buy now
          </Button>
        </div>
      </div>
      {added && (
        <div className="rounded-2xl bg-secondary px-4 py-3 text-sm text-secondary-foreground">
          <p>In your bag. The card travels with it.</p>
          <button
            type="button"
            className="mt-1 font-medium underline underline-offset-4"
            onClick={() => setBagOpen(true)}
          >
            View bag
          </button>
          <Link href="/bag" className="mt-1 block font-medium underline underline-offset-4" onClick={() => setSelected(null)}>
            Review the bag and address
          </Link>
        </div>
      )}
    </div>
  )
}
