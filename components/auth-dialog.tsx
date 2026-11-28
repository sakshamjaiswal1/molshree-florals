"use client"

import { FormEvent, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useShop } from "@/components/shop-context"
import { logIn, logOut, signUp, useAccountState } from "@/lib/account"

export function AuthDialog() {
  const { authOpen, setAuthOpen } = useShop()
  const { account } = useAccountState()
  const [mode, setMode] = useState<"login" | "signup">("login")

  return (
    <Dialog
      open={authOpen}
      onOpenChange={(open) => {
        setAuthOpen(open)
        if (!open) setMode("login")
      }}
    >
      <DialogContent className="sm:max-w-md">
        {account ? (
          <SignedIn
            name={account.name}
            email={account.email}
            onClose={() => setAuthOpen(false)}
          />
        ) : (
          <AuthForm
            key={mode}
            mode={mode}
            onMode={setMode}
            onDone={() => setAuthOpen(false)}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}

function SignedIn({ name, email, onClose }: { name: string; email: string; onClose: () => void }) {
  return (
    <>
      <DialogHeader>
        <DialogTitle className="font-heading text-3xl">Hello, {name.split(" ")[0]}</DialogTitle>
        <DialogDescription>
          Signed in as {email}. This account lives in this browser, on this device.
        </DialogDescription>
      </DialogHeader>
      <div className="flex flex-col gap-3">
        <Button
          type="button"
          className="h-11 rounded-full"
          nativeButton={false}
          render={<Link href="/bag" onClick={onClose} />}
        >
          Review your bag
        </Button>
        <Button
          type="button"
          variant="secondary"
          className="h-11 rounded-full"
          onClick={() => {
            logOut()
            onClose()
          }}
        >
          Log out
        </Button>
      </div>
    </>
  )
}

function AuthForm({
  mode,
  onMode,
  onDone,
}: {
  mode: "login" | "signup"
  onMode: (mode: "login" | "signup") => void
  onDone: () => void
}) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [pending, setPending] = useState(false)

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setPending(true)
    setError("")
    const result =
      mode === "signup"
        ? await signUp({ name, email, password })
        : await logIn({ email, password })
    setPending(false)
    if (!result.ok) {
      setError(result.error)
      return
    }
    onDone()
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle className="font-heading text-3xl">
          {mode === "signup" ? "Create an account" : "Log in"}
        </DialogTitle>
        <DialogDescription>
          {mode === "signup"
            ? "Keep your name and delivery address with the flowers. Sign-in stays in this browser."
            : "Use the email you signed up with on this browser."}
        </DialogDescription>
      </DialogHeader>
      <form onSubmit={onSubmit} className="grid gap-4">
        {mode === "signup" && (
          <div className="space-y-2">
            <Label htmlFor="account-name">Your name</Label>
            <Input
              id="account-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              autoComplete="name"
              className="h-11 bg-background"
            />
          </div>
        )}
        <div className="space-y-2">
          <Label htmlFor="account-email">Email</Label>
          <Input
            id="account-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            className="h-11 bg-background"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="account-password">Password</Label>
          <Input
            id="account-password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
            className="h-11 bg-background"
          />
        </div>
        {error && (
          <p className="rounded-2xl bg-accent px-3 py-2 text-sm text-crimson" role="alert">
            {error}
          </p>
        )}
        <Button type="submit" className="h-11 rounded-full" disabled={pending}>
          {pending ? "One moment…" : mode === "signup" ? "Create account" : "Log in"}
        </Button>
        <button
          type="button"
          className="text-sm text-muted-foreground underline underline-offset-4"
          onClick={() => onMode(mode === "signup" ? "login" : "signup")}
        >
          {mode === "signup" ? "Already have an account? Log in" : "New here? Create an account"}
        </button>
      </form>
    </>
  )
}
