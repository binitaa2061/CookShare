import { X } from 'lucide-react'

function IngredientChips({ items, onRemove }) {
  if (items.length === 0) {
    return (
      <p className="mt-3 text-sm text-ink-muted">
        Type an ingredient and press Enter or a comma to add it.
      </p>
    )
  }

  return (
    <ul aria-label="Pantry ingredients" className="mt-3 flex flex-wrap items-center gap-2">
      <li className="text-sm text-ink-muted">Pantry ingredients:</li>
      {items.map((item) => (
        <li key={item}>
          <span className="inline-flex items-center gap-1 rounded-full border border-line bg-surface py-1 pr-1.5 pl-3 text-sm font-medium capitalize">
            {item}
            <button
              type="button"
              onClick={() => onRemove(item)}
              aria-label={`Remove ${item}`}
              className="rounded-full p-0.5 text-ink-muted hover:text-ink"
            >
              <X size={14} aria-hidden="true" />
            </button>
          </span>
        </li>
      ))}
    </ul>
  )
}

export default IngredientChips