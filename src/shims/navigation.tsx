import { useNavigate } from "react-router-dom"

export function useRouter() {
  const navigate = useNavigate()
  return {
    push(href: string) {
      navigate(href)
    },
    replace(href: string, _options?: { scroll?: boolean }) {
      navigate(href, { replace: true })
    },
  }
}

export function notFound(): never {
  throw new Error("Not found")
}
