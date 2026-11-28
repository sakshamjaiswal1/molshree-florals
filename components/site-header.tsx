"use client"

import Link from "next/link"
import { Menu, Search, ShoppingBag, UserRound } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { useShop } from "@/components/shop-context"
import { useAccountState } from "@/lib/account"

const links = [
  { href: "/bouquets", label: "Bouquets" },
  { href: "/#occasions", label: "Occasions" },
  { href: "/#house", label: "The house" },
  { href: "/#custom", label: "Custom" },
  { href: "/#card", label: "The card" },
]

export function SiteHeader() {
  const { bag, setSearchOpen, setBagOpen, menuOpen, setMenuOpen, setAuthOpen } = useShop()
  const { account } = useAccountState()
  const count = bag.reduce((sum, item) => sum + item.quantity, 0)
  const firstName = account?.name.split(" ")[0]

  return (
    <div className="sticky top-0 z-40">
      <p className="bg-crimson px-4 py-2 text-center text-xs tracking-wide text-primary-foreground sm:text-sm">
        A complimentary card is tied to every bouquet. You write the message.
      </p>
      <header className="border-b border-border/80 bg-[#fbf4ee]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:h-[4.5rem] sm:px-6">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-11 md:hidden"
            aria-label="Open the menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu />
          </Button>
          <Link href="/" className="min-w-0 flex-1 md:flex-none">
            <span className="font-heading block text-[1.65rem] leading-none tracking-tight text-foreground sm:text-3xl">
              Molshree
            </span>
            <span className="mt-0.5 block text-[0.62rem] tracking-[0.28em] text-crimson uppercase">
              Florals
            </span>
          </Link>
          <nav className="hidden flex-1 items-center justify-center gap-1 md:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-2 text-sm text-foreground/80 transition-colors hover:bg-accent hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-11"
              aria-label="Search flowers"
              onClick={() => setSearchOpen(true)}
            >
              <Search />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-11"
              aria-label={account ? `Account, ${account.name}` : "Sign up or log in"}
              onClick={() => setAuthOpen(true)}
            >
              <UserRound />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="relative size-11"
              aria-label={`Open bag, ${count} ${count === 1 ? "item" : "items"}`}
              onClick={() => setBagOpen(true)}
            >
              <ShoppingBag />
              {count > 0 && (
                <span className="absolute top-1 right-1 flex size-4 items-center justify-center rounded-full bg-crimson text-[10px] text-primary-foreground">
                  {count > 9 ? "9+" : count}
                </span>
              )}
            </Button>
          </div>
        </div>
      </header>
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="w-[min(100%,20rem)] bg-background">
          <SheetHeader>
            <SheetTitle className="font-heading text-3xl">Molshree</SheetTitle>
            <SheetDescription>Find your way around the shop.</SheetDescription>
          </SheetHeader>
          <nav className="flex flex-col gap-1 px-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-2xl px-3 py-3 text-lg hover:bg-accent"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/bag"
              onClick={() => setMenuOpen(false)}
              className="rounded-2xl px-3 py-3 text-lg hover:bg-accent"
            >
              Your bag
            </Link>
            <button
              type="button"
              className="rounded-2xl px-3 py-3 text-left text-lg hover:bg-accent"
              onClick={() => {
                setMenuOpen(false)
                setAuthOpen(true)
              }}
            >
              {account ? firstName : "Sign up or log in"}
            </button>
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  )
}
