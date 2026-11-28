import type { ImgHTMLAttributes } from "react"

type Props = ImgHTMLAttributes<HTMLImageElement> & {
  fill?: boolean
  priority?: boolean
  sizes?: string
}

export default function Image({ fill, priority: _priority, sizes: _sizes, className, alt = "", ...props }: Props) {
  if (fill) {
    return <img alt={alt} className={["absolute inset-0 size-full", className].filter(Boolean).join(" ")} {...props} />
  }
  return <img alt={alt} className={className} {...props} />
}
