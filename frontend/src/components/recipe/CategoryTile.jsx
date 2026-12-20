import { Link } from 'react-router-dom'
import { categoryIcons, fallbackCategoryIcon } from '../../utils/categoryIcons'

function CategoryTile({ category }) {
  const Icon = categoryIcons[category.slug] ?? fallbackCategoryIcon
  const count = category.recipeCount

  return (
    <Link
      to={`/explore?category=${category.slug}`}
      className="flex items-center gap-3 rounded-lg border border-line bg-card p-3 transition-colors hover:border-primary"
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-surface text-primary-dark">
        <Icon size={20} aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block truncate font-medium">{category.name}</span>
        <span className="block text-sm text-ink-muted">
          {count} {count === 1 ? 'recipe' : 'recipes'}
        </span>
      </span>
    </Link>
  )
}

export default CategoryTile