# Molshree Florals

Molshree Florals: a homepage and a bouquet shop. Eight bouquets from ₹599 to ₹1,599, plus a way to request loose flowers, crochet flowers, single stems, and custom pieces. Every bouquet includes a complimentary card.

The look is soft peach, lime green, and a hint of crimson. Loose, crochet, single, and checkout pages are next.

- `/` — homepage
- `/bouquets` — the eight, with an occasion filter (`?occasion=Wedding`)
- `/bouquets/tulip-morning` — size, wrap, quantity, and the complimentary card
- `/bag` — the cart, a delivery address, and sign up or log in

## Run it

This is a React app (Vite and React Router).

```bash
npm install
npm run dev
```

The dev server uses port 3847:

```bash
npx vite --host 0.0.0.0 --port 3847
```

Open [http://127.0.0.1:3847](http://127.0.0.1:3847).

## What you can do

- Search the eight bouquets, or jump to loose, crochet, single, and custom.
- Open a bouquet and choose Petite, Classic, or Statement, then peach tissue, lime paper, or a crimson ribbon.
- Filter by occasion: birthday, wedding, anniversary, just because, sympathy, same-day, subscription, festival.
- Add a bouquet to the cart, or buy it now. Open it first to change the size, wrap, quantity, or card.
- Write the complimentary card (or leave it blank).
- Review the bag, leave a delivery address, and sign up or log in. Accounts stay in this browser.
- Send a studio brief for anything that is not one of the eight.

## Scripts

- `npm run dev` — React dev server
- `npm run lint` — typecheck
- `npm run build` — production build
- `npm run preview` — serve the production build
