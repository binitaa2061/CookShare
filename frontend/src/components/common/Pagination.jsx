import { ChevronLeft, ChevronRight } from 'lucide-react'

// 1 … 4 5 6 … 14 : always the first, last and the pages around the current one
function getPageItems(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, index) => index + 1)

  const items = [1]
  const start = Math.max(2, current - 1)
  const end = Math.min(total - 1, current + 1)
  if (start > 2) items.push('gap-start')
  for (let page = start; page <= end; page++) items.push(page)
  if (end < total - 1) items.push('gap-end')
  items.push(total)
  return items
}

const pageButton =
  'flex h-9 min-w-9 items-center justify-center rounded-md border px-3 text-sm font-medium transition-colors'

function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null

  return (
    <nav aria-label="Pagination" className="mt-10 flex items-center justify-between gap-2 border-t border-line pt-6">
      <button
        type="button"
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
        className={`${pageButton} gap-1 border-line bg-card hover:bg-surface disabled:pointer-events-none disabled:opacity-40`}
      >
        <ChevronLeft size={16} aria-hidden="true" />
        <span className="hidden sm:inline">Previous</span>
      </button>

      <ul className="flex items-center gap-1.5">
        {getPageItems(page, totalPages).map((item) =>
          typeof item === 'string' ? (
            <li key={item} className="px-1 text-ink-muted" aria-hidden="true">
              …
            </li>
          ) : (
            <li key={item}>
              <button
                type="button"
                onClick={() => onChange(item)}
                aria-current={item === page ? 'page' : undefined}
                className={`${pageButton} ${
                  item === page
                    ? 'border-primary bg-primary text-white'
                    : 'border-line bg-card hover:bg-surface'
                }`}
              >
                {item}
              </button>
            </li>
          ),
        )}
      </ul>

      <button
        type="button"
        disabled={page === totalPages}
        onClick={() => onChange(page + 1)}
        className={`${pageButton} gap-1 border-line bg-card hover:bg-surface disabled:pointer-events-none disabled:opacity-40`}
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight size={16} aria-hidden="true" />
      </button>
    </nav>
  )
}

export default Pagination