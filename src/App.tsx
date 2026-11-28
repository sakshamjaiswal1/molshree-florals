import { useEffect } from "react"
import { Link, Route, Routes, useParams, useSearchParams } from "react-router-dom"
import { BagReview } from "@/components/bag-review"
import { BouquetDetail } from "@/components/bouquet-detail"
import { BouquetShop } from "@/components/bouquet-shop"
import { HomePage } from "@/components/home-page"
import { SiteShell } from "@/components/site-shell"
import { bouquets, occasions, type Occasion } from "@/lib/catalog"

function useTitle(title: string) {
  useEffect(() => {
    document.title = title
  }, [title])
}

function HomeRoute() {
  useTitle("Molshree Florals")
  return <HomePage />
}

function BouquetsRoute() {
  const [params] = useSearchParams()
  const value = params.get("occasion")
  const initial = occasions.includes(value as Occasion) ? (value as Occasion) : "All"
  useTitle("Bouquets · Molshree Florals")
  return <BouquetShop key={initial} initial={initial} />
}

function BouquetRoute() {
  const { id } = useParams()
  const bouquet = bouquets.find((item) => item.id === id)
  useTitle(bouquet ? `${bouquet.name} · Molshree Florals` : "Bouquet · Molshree Florals")
  if (!bouquet) {
    return (
      <main className="mx-auto max-w-3xl px-5 py-20 text-center">
        <p className="text-xs tracking-[0.24em] text-crimson uppercase">Missing</p>
        <h1 className="mt-3 font-heading text-5xl">That bouquet isn’t in the house.</h1>
        <Link to="/bouquets" className="mt-6 inline-block text-sm underline underline-offset-4">
          Back to the eight
        </Link>
      </main>
    )
  }
  return <BouquetDetail bouquet={bouquet} others={bouquets.filter((item) => item.id !== bouquet.id)} />
}

function BagRoute() {
  useTitle("Your bag · Molshree Florals")
  return <BagReview />
}

export function App() {
  return (
    <SiteShell>
      <Routes>
        <Route path="/" element={<HomeRoute />} />
        <Route path="/bouquets" element={<BouquetsRoute />} />
        <Route path="/bouquets/:id" element={<BouquetRoute />} />
        <Route path="/bag" element={<BagRoute />} />
      </Routes>
    </SiteShell>
  )
}
