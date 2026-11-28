"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useShop } from "@/components/shop-context"
import type { Bouquet } from "@/lib/catalog"

export function BouquetActions({ bouquet, compact = false }: { bouquet: Bouquet; compact?: boolean }) {
  const { addItem, setBagOpen } = useShop()
  const router = useRouter()

  function draft() {
    return {
      bouquetId: bouquet.id,
      name: bouquet.name,
      image: bouquet.image,
      size: "classic" as const,
      wrap: "peach" as const,
      cardMessage: "",
      price: bouquet.price,
    }
  }

  const height = compact ? "h-9 rounded-full px-2 text-xs" : "h-10 rounded-full px-2 text-sm"

  return (
    <div className={`flex flex-col gap-2 ${compact ? "mt-2" : "mt-3"}`}>
      <Button
        type="button"
        variant="secondary"
        className={height}
        onClick={() => {
          addItem(draft())
          setBagOpen(true)
        }}
      >
        Add to cart
      </Button>
      <Button
        type="button"
        className={height}
        onClick={() => {
          addItem(draft())
          router.push("/bag")
        }}
      >
        Buy now
      </Button>
    </div>
  )
}
