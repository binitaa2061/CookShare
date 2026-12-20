import { Link } from 'react-router-dom'
import { Bookmark, Heart } from 'lucide-react'
import Avatar from '../common/Avatar'
import { formatDifficulty, formatDuration } from '../../utils/formatters'

// Props contract (the API will return this shape later):
// recipe = { id, title, description, imageUrl, category, totalMinutes, difficulty,
//            author: { displayName, avatarUrl }, likeCount, isLiked, isSaved }
// The like and save handlers come from the parent, so this card holds no data logic.
function RecipeCard({ recipe, onToggleLike, onToggleSave }) {
  const {
    id,
    title,
    description,
    imageUrl,
    category,
    totalMinutes,
    difficulty,
    author,
    likeCount,
    isLiked,
    isSaved,
  } = recipe

  return (
    <article className="relative flex flex-col overflow-hidden rounded-lg border border-line bg-card">
      <Link to={`/recipes/${id}`} className="block aspect-4/3 bg-surface" tabIndex={-1}>
        {imageUrl && <img src={imageUrl} alt="" loading="lazy" className="size-full object-cover" />}
      </Link>

      {/* Sits outside the links: a button inside a link is invalid HTML. */}
      <button
        type="button"
        onClick={() => onToggleSave?.(recipe)}
        aria-pressed={isSaved}
        aria-label={isSaved ? 'Remove from favourites' : 'Save to favourites'}
        className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-card text-ink shadow-sm transition-colors hover:text-primary-dark"
      >
        <Bookmark size={18} className={isSaved ? 'fill-current text-primary-dark' : ''} />
      </button>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
          <span className="rounded bg-primary-light/40 px-2 py-0.5 font-semibold text-ink">
            {category}
          </span>
          <span>{formatDuration(totalMinutes)}</span>
          <span>{formatDifficulty(difficulty)}</span>
        </div>

        <h3 className="mt-3 text-lg leading-snug font-semibold">
          <Link to={`/recipes/${id}`} className="hover:text-primary-dark">
            {title}
          </Link>
        </h3>

        {description && (
          <p className="mt-1.5 line-clamp-2 text-sm text-ink-muted">{description}</p>
        )}

        <div className="mt-auto flex items-center justify-between border-t border-line pt-3 mt-4">
          <span className="flex min-w-0 items-center gap-2 text-sm text-ink-muted">
            <Avatar name={author.displayName} imageUrl={author.avatarUrl} />
            <span className="truncate">{author.displayName}</span>
          </span>

          <button
            type="button"
            onClick={() => onToggleLike?.(recipe)}
            aria-pressed={isLiked}
            aria-label={isLiked ? 'Unlike this recipe' : 'Like this recipe'}
            className="flex items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-primary-dark"
          >
            <Heart size={16} className={isLiked ? 'fill-current text-primary-dark' : ''} />
            {likeCount}
          </button>
        </div>
      </div>
    </article>
  )
}

export default RecipeCard