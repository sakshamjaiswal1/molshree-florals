"use client"

import type { ReactNode } from "react"
import { ShopProvider } from "@/components/shop-context"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { SearchDialog } from "@/components/search-dialog"
import { CustomizeDialog } from "@/components/customize-dialog"
import { BagSheet } from "@/components/bag-sheet"
import { AuthDialog } from "@/components/auth-dialog"

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <ShopProvider>
      <div id="top" className="flex min-h-full flex-1 flex-col">
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
        <SearchDialog />
        <CustomizeDialog />
        <BagSheet />
        <AuthDialog />
      </div>
    </ShopProvider>
  )
}
