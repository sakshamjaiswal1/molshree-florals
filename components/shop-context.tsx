"use client"

import {
  createContext,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react"
import type { Arrangement, Bouquet, Occasion, SizeId, WrapId } from "@/lib/catalog"

const BAG_KEY = "molshree-bag"
const listeners = new Set<() => void>()

export type BagDraft = {
  bouquetId: string
  name: string
  image: string
  size: SizeId
  wrap: WrapId
  cardMessage: string
  price: number
  quantity?: number
}

function readRawBag() {
  if (typeof window === "undefined") return "[]"
  return localStorage.getItem(BAG_KEY) ?? "[]"
}

function subscribeBag(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function writeBag(next: BagItem[]) {
  localStorage.setItem(BAG_KEY, JSON.stringify(next))
  listeners.forEach((listener) => listener())
}

function parseBag(raw: string): BagItem[] {
  try {
    const parsed = JSON.parse(raw) as BagItem[]
    if (!Array.isArray(parsed)) return []
    return parsed.flatMap((item) => {
      if (!item || typeof item.id !== "string" || typeof item.name !== "string") return []
      const quantity = Number.isFinite(item.quantity) && item.quantity > 0 ? Math.floor(item.quantity) : 1
      return [{ ...item, quantity }]
    })
  } catch {
    return []
  }
}

function mergeLine(bag: BagItem[], item: BagDraft) {
  const quantity = item.quantity ?? 1
  const index = bag.findIndex(
    (line) =>
      line.bouquetId === item.bouquetId &&
      line.size === item.size &&
      line.wrap === item.wrap &&
      line.cardMessage === item.cardMessage
  )
  if (index === -1) {
    return [...bag, { ...item, quantity, id: crypto.randomUUID() }]
  }
  return bag.map((line, lineIndex) =>
    lineIndex === index ? { ...line, quantity: line.quantity + quantity, price: item.price } : line
  )
}

export type BagItem = {
  id: string
  bouquetId: string
  name: string
  image: string
  size: SizeId
  wrap: WrapId
  cardMessage: string
  price: number
  quantity: number
}

type ShopContextValue = {
  bag: BagItem[]
  addItem: (item: BagDraft) => void
  addMany: (items: BagDraft[]) => void
  setQuantity: (id: string, quantity: number) => void
  removeItem: (id: string) => void
  clearBag: () => void
  authOpen: boolean
  setAuthOpen: (open: boolean) => void
  bagOpen: boolean
  setBagOpen: (open: boolean) => void
  searchOpen: boolean
  setSearchOpen: (open: boolean) => void
  menuOpen: boolean
  setMenuOpen: (open: boolean) => void
  selected: Bouquet | null
  setSelected: (bouquet: Bouquet | null) => void
  occasion: Occasion | "All"
  setOccasion: (occasion: Occasion | "All") => void
  arrangement: Arrangement
  setArrangement: (arrangement: Arrangement) => void
  notice: string
}

const ShopContext = createContext<ShopContextValue | null>(null)

export function ShopProvider({ children }: { children: ReactNode }) {
  const rawBag = useSyncExternalStore(subscribeBag, readRawBag, () => "[]")
  const bag = useMemo(() => parseBag(rawBag), [rawBag])
  const [bagOpen, setBagOpen] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [selected, setSelected] = useState<Bouquet | null>(null)
  const [occasion, setOccasion] = useState<Occasion | "All">("All")
  const [arrangement, setArrangement] = useState<Arrangement>("Custom")
  const [notice, setNotice] = useState("")

  const value = useMemo<ShopContextValue>(
    () => ({
      bag,
      addItem: (item) => {
        const quantity = item.quantity ?? 1
        writeBag(mergeLine(bag, item))
        setNotice(
          quantity > 1
            ? `${quantity} ${item.name} are in your bag.`
            : `${item.name} is in your bag, with the complimentary card.`
        )
      },
      addMany: (items) => {
        const next = items.reduce((current, item) => mergeLine(current, item), bag)
        writeBag(next)
        const count = items.reduce((sum, item) => sum + (item.quantity ?? 1), 0)
        setNotice(`${count} ${count === 1 ? "bouquet is" : "bouquets are"} in your bag.`)
        setBagOpen(true)
      },
      setQuantity: (id, quantity) => {
        if (quantity < 1) writeBag(bag.filter((item) => item.id !== id))
        else writeBag(bag.map((item) => (item.id === id ? { ...item, quantity: Math.min(12, quantity) } : item)))
      },
      removeItem: (id) => writeBag(bag.filter((item) => item.id !== id)),
      clearBag: () => writeBag([]),
      authOpen,
      setAuthOpen,
      bagOpen,
      setBagOpen,
      searchOpen,
      setSearchOpen,
      menuOpen,
      setMenuOpen,
      selected,
      setSelected,
      occasion,
      setOccasion,
      arrangement,
      setArrangement,
      notice,
    }),
    [arrangement, authOpen, bag, bagOpen, menuOpen, notice, occasion, searchOpen, selected]
  )

  return (
    <ShopContext.Provider value={value}>
      {children}
      <p className="sr-only" aria-live="polite">
        {notice}
      </p>
    </ShopContext.Provider>
  )
}

export function useShop() {
  const value = useContext(ShopContext)
  if (!value) throw new Error("useShop must be used within ShopProvider")
  return value
}
