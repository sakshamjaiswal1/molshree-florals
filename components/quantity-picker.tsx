export function QuantityPicker({
  value,
  onChange,
  name,
}: {
  value: number
  onChange: (next: number) => void
  name: string
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm font-medium">How many</span>
      <div className="inline-flex items-center rounded-full border border-border bg-card">
        <button
          type="button"
          className="size-9 text-lg leading-none"
          aria-label={`Fewer ${name}`}
          onClick={() => onChange(Math.max(1, value - 1))}
        >
          −
        </button>
        <span className="w-6 text-center text-sm tabular-nums">{value}</span>
        <button
          type="button"
          className="size-9 text-lg leading-none"
          aria-label={`More ${name}`}
          onClick={() => onChange(Math.min(12, value + 1))}
        >
          +
        </button>
      </div>
    </div>
  )
}
