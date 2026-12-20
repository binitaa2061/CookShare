import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { formatDuration } from '../../utils/formatters'

function RecipeListItem({ recipe }) {
  const { id, title, imageUrl, category, totalMinutes, author } = recipe

  return (
    <li>
      <Link
        to={`/recipes/${id}`}
        className="flex items-center gap-4 p-3 transition-colors hover:bg-surface"
      >
        <span className="size-16 shrink-0 overflow-hidden rounded-md bg-surface">
          {imageUrl && <img src={imageUrl} alt="" loading="lazy" className="size-full object-cover" />}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-heading text-base font-semibold">{title}</span>
          <span className="mt-1 block truncate text-sm text-ink-muted">
            {author.displayName} · {formatDuration(totalMinutes)} · {category}
          </span>
        </span>
        <ChevronRight size={18} className="shrink-0 text-ink-muted" aria-hidden="true" />
      </Link>
    </li>
  )
}

export default RecipeListItem