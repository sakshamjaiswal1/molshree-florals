export const occasions = [
  "Birthday",
  "Wedding",
  "Anniversary",
  "Just because",
  "Sympathy",
  "Same-day",
  "Subscription",
  "Festival",
] as const

export type Occasion = (typeof occasions)[number]

export const arrangements = [
  "Bouquet",
  "Loose flowers",
  "Crochet flowers",
  "Single stem",
  "Custom",
] as const

export type Arrangement = (typeof arrangements)[number]

export const sizes = [
  {
    id: "petite",
    label: "Petite",
    detail: "A smaller tie",
    adjust: -150,
  },
  {
    id: "classic",
    label: "Classic",
    detail: "The bunch you see priced",
    adjust: 0,
  },
  {
    id: "statement",
    label: "Statement",
    detail: "An armful more",
    adjust: 400,
  },
] as const

export type SizeId = (typeof sizes)[number]["id"]

export const wraps = [
  { id: "peach", label: "Peach tissue", swatch: "#f6d7c6" },
  { id: "lime", label: "Lime paper", swatch: "#d7e67a" },
  { id: "crimson", label: "Crimson ribbon", swatch: "#9e2f45" },
] as const

export type WrapId = (typeof wraps)[number]["id"]

export type Bouquet = {
  id: string
  name: string
  price: number
  flowers: string
  note: string
  occasions: Occasion[]
  image: string
  imageAlt: string
}

export const bouquets: Bouquet[] = [
  {
    id: "tulip-morning",
    name: "Tulip Morning",
    price: 599,
    flowers: "Pink and yellow tulips",
    note: "A light bunch of tulips. Easy for a desk, bright enough for a birthday.",
    occasions: ["Birthday", "Just because", "Same-day", "Sympathy", "Subscription"],
    image: "/flowers/tulip-morning.jpg",
    imageAlt: "Pink and yellow tulips against a white background",
  },
  {
    id: "blush-garden",
    name: "Blush Garden",
    price: 749,
    flowers: "Garden roses in blush and cream",
    note: "Full roses and nothing competing with them. For weddings, anniversaries, and a very good birthday.",
    occasions: ["Wedding", "Anniversary", "Birthday", "Sympathy"],
    image: "/flowers/blush-garden.jpg",
    imageAlt: "A close bouquet of blush pink garden roses with dark leaves",
  },
  {
    id: "lime-parcel",
    name: "Lime Parcel",
    price: 899,
    flowers: "Sunflower, olive, and white filler in kraft",
    note: "Wrapped like a gift. The greens do as much work as the bloom, and the card is already on the string.",
    occasions: ["Birthday", "Just because", "Same-day", "Subscription"],
    image: "/flowers/lime-parcel.jpg",
    imageAlt: "A hand holding a kraft-wrapped bouquet with a sunflower, white flowers, olive leaves, and a small card",
  },
  {
    id: "saffron-bunch",
    name: "Saffron Bunch",
    price: 999,
    flowers: "Orange roses, tulips, snapdragon, and thistle",
    note: "A warm mixed tie for festivals and for rooms that are about to fill up.",
    occasions: ["Festival", "Wedding", "Birthday", "Just because"],
    image: "/flowers/saffron-bunch.jpg",
    imageAlt: "An orange and coral mixed bouquet of roses, tulips, and snapdragons in a glass bottle",
  },
  {
    id: "crimson-note",
    name: "Crimson Note",
    price: 1149,
    flowers: "Cream, blush, and crimson-edged roses",
    note: "Soft through the middle, crimson along the rim. The anniversary bunch.",
    occasions: ["Anniversary", "Wedding", "Just because", "Festival"],
    image: "/flowers/crimson-note.jpg",
    imageAlt: "A bouquet of cream, blush, and crimson-edged roses in a square glass vase",
  },
  {
    id: "peach-whisper",
    name: "Peach Whisper",
    price: 1249,
    flowers: "Peach roses, pale pink blooms, and eucalyptus",
    note: "Tied in a ribbon the colour of the petals. Quiet enough for sympathy, full enough for a vow.",
    occasions: ["Wedding", "Sympathy", "Anniversary", "Birthday"],
    image: "/flowers/peach-whisper.jpg",
    imageAlt: "A peach and blush bouquet with eucalyptus, tied with a silk ribbon in a glass vase",
  },
  {
    id: "grand-molshree",
    name: "Grand Molshree",
    price: 1399,
    flowers: "Peach roses, cream roses, berries, and trailing eucalyptus",
    note: "The mixed bouquet in the photograph at the top of this page. Our signature armful.",
    occasions: [
      "Wedding",
      "Festival",
      "Birthday",
      "Anniversary",
      "Same-day",
      "Subscription",
    ],
    image: "/flowers/hero.jpg",
    imageAlt: "A mixed bouquet of peach roses, cream roses, purple blooms, berries, and eucalyptus",
  },
  {
    id: "crimson-court",
    name: "Crimson Court",
    price: 1599,
    flowers: "Crimson roses, packed tight",
    note: "Shoulder to shoulder, with no filler hiding the red. The fullest crimson we send.",
    occasions: ["Anniversary", "Wedding", "Festival", "Just because"],
    image: "/flowers/crimson-court.jpg",
    imageAlt: "A dense bed of open crimson roses with dark green leaves",
  },
]

export type House = {
  id: string
  title: string
  detail: string
  arrangement: Arrangement
  image: string
  imageAlt: string
}

export const houses: House[] = [
  {
    id: "bouquets",
    title: "Bouquets",
    detail: "Eight tied bunches, from ₹599, each one open to a different size and wrap.",
    arrangement: "Bouquet",
    image: "/flowers/house-bouquet.jpg",
    imageAlt: "A small peach, pink, and crimson bouquet held against a plain white wall",
  },
  {
    id: "loose",
    title: "Loose flowers",
    detail: "Stems by the bunch, the way a market stall sells them. Name the colour and the count.",
    arrangement: "Loose flowers",
    image: "/flowers/loose.jpg",
    imageAlt: "Buckets and crates of loose roses and seasonal flowers outside a flower shop",
  },
  {
    id: "crochet",
    title: "Crochet flowers",
    detail: "Yarn blossoms that stay. The gesture, without the wilt.",
    arrangement: "Crochet flowers",
    image: "/flowers/crochet.png",
    imageAlt: "A wrapped bouquet of crochet flowers, with a sunflower, a rose, and small blossoms in green paper",
  },
  {
    id: "single",
    title: "Single stems",
    detail: "One flower, chosen properly. A rose, a tulip, whatever the day asks for.",
    arrangement: "Single stem",
    image: "/flowers/single.jpg",
    imageAlt: "A single red rose laid across scattered book pages",
  },
  {
    id: "custom",
    title: "Custom",
    detail: "Occasion, palette, budget. We compose it, and the card is still included.",
    arrangement: "Custom",
    image: "/flowers/saffron-bunch.jpg",
    imageAlt: "A custom mixed bouquet of orange roses and tulips",
  },
]

export function formatInr(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value)
}

export function priceFor(base: number, size: SizeId) {
  const adjust = sizes.find((item) => item.id === size)?.adjust ?? 0
  return base + adjust
}

export function wrapLabel(id: WrapId) {
  return wraps.find((item) => item.id === id)?.label ?? id
}

export function sizeLabel(id: SizeId) {
  return sizes.find((item) => item.id === id)?.label ?? id
}

export type StudioHit = {
  type: "studio"
  arrangement: Arrangement
  title: string
  detail: string
}

export type BouquetHit = {
  type: "bouquet"
  bouquet: Bouquet
}

export type SearchHit = BouquetHit | StudioHit

const studioSearch: Array<StudioHit & { keywords: string }> = [
  {
    type: "studio",
    arrangement: "Loose flowers",
    title: "Loose flowers",
    detail: "Order stems by colour and count in the studio below.",
    keywords: "loose flowers stems market bunch",
  },
  {
    type: "studio",
    arrangement: "Crochet flowers",
    title: "Crochet flowers",
    detail: "Handmade yarn blossoms, composed with you.",
    keywords: "crochet yarn handmade wool knit flower",
  },
  {
    type: "studio",
    arrangement: "Single stem",
    title: "Single stems",
    detail: "One flower, wrapped, with the complimentary card.",
    keywords: "single stem one rose tulip",
  },
  {
    type: "studio",
    arrangement: "Custom",
    title: "Something custom",
    detail: "Tell us the occasion. We will design the piece.",
    keywords: "custom bespoke design personalised personalized",
  },
]

export function searchCatalog(query: string): SearchHit[] {
  const needle = query.trim().toLowerCase()
  if (!needle) {
    return bouquets.map((bouquet) => ({ type: "bouquet", bouquet }))
  }

  const bouquetHits: SearchHit[] = bouquets
    .filter((bouquet) => {
      const haystack = [
        bouquet.name,
        bouquet.flowers,
        bouquet.note,
        ...bouquet.occasions,
      ]
        .join(" ")
        .toLowerCase()
      return haystack.includes(needle)
    })
    .map((bouquet) => ({ type: "bouquet", bouquet }))

  const studioHits: SearchHit[] = studioSearch.filter((entry) => {
    const haystack = `${entry.title} ${entry.detail} ${entry.keywords}`.toLowerCase()
    return haystack.includes(needle)
  })

  return [...studioHits, ...bouquetHits]
}
