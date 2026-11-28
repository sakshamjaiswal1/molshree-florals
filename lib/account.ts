"use client"

import { useMemo, useSyncExternalStore } from "react"
import type { SizeId, WrapId } from "@/lib/catalog"

export type Address = {
  name: string
  phone: string
  line: string
  city: string
  pin: string
  note: string
}

export type PublicAccount = {
  id: string
  name: string
  email: string
}

export type OrderLine = {
  name: string
  image: string
  size: SizeId
  wrap: WrapId
  cardMessage: string
  price: number
  quantity: number
}

export type Order = {
  id: string
  at: string
  lines: OrderLine[]
  address: Address
  email: string | null
  total: number
}

type StoredAccount = PublicAccount & {
  salt: string
  passwordHash: string
  address: Address | null
}

type Snapshot = {
  accounts: StoredAccount[]
  sessionId: string
  guestAddress: Address | null
  lastOrder: Order | null
}

const ACCOUNTS_KEY = "molshree-accounts"
const SESSION_KEY = "molshree-session"
const GUEST_KEY = "molshree-address"
const ORDER_KEY = "molshree-last-order"
const EMPTY = '{"accounts":[],"sessionId":"","guestAddress":null,"lastOrder":null}'

const listeners = new Set<() => void>()

export function emptyAddress(): Address {
  return { name: "", phone: "", line: "", city: "", pin: "", note: "" }
}

export function validateAddress(address: Address) {
  if (address.name.trim().length < 2) return "Add the name we should write on the delivery."
  const phone = address.phone.replace(/\D/g, "")
  if (!/^[6-9]\d{9}$/.test(phone)) return "Add a 10-digit mobile number."
  if (address.line.trim().length < 6) return "Add the house, street, and area."
  if (address.city.trim().length < 2) return "Add the city."
  if (!/^\d{6}$/.test(address.pin.trim())) return "Add a 6-digit PIN code."
  if (address.note.trim().length > 160) return "Keep the delivery note under 160 characters."
  return null
}

export function tidyAddress(address: Address): Address {
  return {
    name: address.name.trim(),
    phone: address.phone.replace(/\D/g, ""),
    line: address.line.trim(),
    city: address.city.trim(),
    pin: address.pin.trim(),
    note: address.note.trim(),
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function readSnapshot() {
  if (typeof window === "undefined") return EMPTY
  try {
    const accounts = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) ?? "[]") as StoredAccount[]
    const guestAddress = JSON.parse(localStorage.getItem(GUEST_KEY) ?? "null") as Address | null
    const lastOrder = JSON.parse(localStorage.getItem(ORDER_KEY) ?? "null") as Order | null
    return JSON.stringify({
      accounts: Array.isArray(accounts) ? accounts : [],
      sessionId: localStorage.getItem(SESSION_KEY) ?? "",
      guestAddress,
      lastOrder,
    } satisfies Snapshot)
  } catch {
    return EMPTY
  }
}

function load(): Snapshot {
  return JSON.parse(readSnapshot()) as Snapshot
}

function commit(next: Snapshot) {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(next.accounts))
  if (next.sessionId) localStorage.setItem(SESSION_KEY, next.sessionId)
  else localStorage.removeItem(SESSION_KEY)
  if (next.guestAddress) localStorage.setItem(GUEST_KEY, JSON.stringify(next.guestAddress))
  else localStorage.removeItem(GUEST_KEY)
  if (next.lastOrder) localStorage.setItem(ORDER_KEY, JSON.stringify(next.lastOrder))
  else localStorage.removeItem(ORDER_KEY)
  listeners.forEach((listener) => listener())
}

function hasAnything(address: Address | null) {
  if (!address) return false
  return Object.values(address).some((value) => value.trim().length > 0)
}

async function hashPassword(password: string, salt: string) {
  const data = new TextEncoder().encode(`molshree:${salt}:${password}`)
  const digest = await crypto.subtle.digest("SHA-256", data)
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("")
}

function validEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export async function signUp(input: { name: string; email: string; password: string }) {
  const name = input.name.trim()
  const email = input.email.trim().toLowerCase()
  if (name.length < 2) return { ok: false as const, error: "Add the name we should know you by." }
  if (!validEmail(email)) return { ok: false as const, error: "That email doesn’t look complete." }
  if (input.password.length < 8) return { ok: false as const, error: "Use at least 8 characters for the password." }

  const snap = load()
  if (snap.accounts.some((account) => account.email === email)) {
    return { ok: false as const, error: "An account with that email is already here. Log in instead." }
  }

  const salt = crypto.randomUUID()
  const passwordHash = await hashPassword(input.password, salt)
  const account: StoredAccount = {
    id: crypto.randomUUID(),
    name,
    email,
    salt,
    passwordHash,
    address: hasAnything(snap.guestAddress) && snap.guestAddress ? tidyAddress(snap.guestAddress) : null,
  }
  commit({ ...snap, accounts: [...snap.accounts, account], sessionId: account.id })
  return { ok: true as const }
}

export async function logIn(input: { email: string; password: string }) {
  const email = input.email.trim().toLowerCase()
  const snap = load()
  const account = snap.accounts.find((item) => item.email === email)
  if (!account) return { ok: false as const, error: "That email and password don’t match." }
  const passwordHash = await hashPassword(input.password, account.salt)
  if (passwordHash !== account.passwordHash) {
    return { ok: false as const, error: "That email and password don’t match." }
  }
  const address = hasAnything(account.address)
    ? account.address
    : hasAnything(snap.guestAddress) && snap.guestAddress
      ? tidyAddress(snap.guestAddress)
      : null
  const accounts = snap.accounts.map((item) => (item.id === account.id ? { ...item, address } : item))
  commit({ ...snap, accounts, sessionId: account.id })
  return { ok: true as const }
}

export function logOut() {
  const snap = load()
  commit({ ...snap, sessionId: "" })
}

export function saveAddress(address: Address) {
  const snap = load()
  const account = snap.accounts.find((item) => item.id === snap.sessionId)
  if (!account) {
    commit({ ...snap, guestAddress: address })
    return
  }
  commit({
    ...snap,
    accounts: snap.accounts.map((item) => (item.id === account.id ? { ...item, address } : item)),
  })
}

export function saveOrder(order: Order) {
  const snap = load()
  commit({ ...snap, lastOrder: order })
}

export function useAccountState() {
  const raw = useSyncExternalStore(subscribe, readSnapshot, () => EMPTY)
  return useMemo(() => {
    const snap = JSON.parse(raw) as Snapshot
    const stored = snap.accounts.find((account) => account.id === snap.sessionId) ?? null
    const account: PublicAccount | null = stored
      ? { id: stored.id, name: stored.name, email: stored.email }
      : null
    const address = stored?.address ?? snap.guestAddress ?? emptyAddress()
    return { account, address, lastOrder: snap.lastOrder }
  }, [raw])
}
