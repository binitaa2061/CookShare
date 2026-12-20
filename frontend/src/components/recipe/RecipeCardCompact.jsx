import { Link } from 'react-router-dom'
import LikeButton from './LikeButton'
import SaveButton from './SaveButton'
import { formatDifficulty, formatDuration } from '../../utils/formatters'

function RecipeCardCompact({ recipe, onToggleLike, onToggleSave }) {
  const { id, title, imageUrl, category, totalMinutes, difficulty, author } = recipe

  return (
    <article className="relative overflow-hidden rounded-lg border border-line bg-card">
      <Link to={`/recipes/${id}`} tabIndex={-1} className="block aspect-16/10 bg-surface">
        {imageUrl && <img src={imageUrl} alt="" loading="lazy" className="size-full object-cover" />}
      </Link>

      <SaveButton
        isSaved={recipe.isSaved}
        onClick={() => onToggleSave?.(recipe)}
        className="absolute top-3 right-3"
      />

      <div className="p-4">
        <p className="text-xs text-ink-muted">
          {formatDuration(totalMinutes)} · {formatDifficulty(difficulty)} · {category}
        </p>
        <h3 className="mt-2 text-lg leading-snug font-semibold">
          <Link to={`/recipes/${id}`} className="hover:text-primary-dark">
            {title}
          </Link>
        </h3>
        <div className="mt-3 flex items-center justify-between gap-3">
          <span className="truncate text-sm text-ink-muted">By {author.displayName}</span>
          <LikeButton
            isLiked={recipe.isLiked}
            count={recipe.likeCount}
            onClick={() => onToggleLike?.(recipe)}
          />
        </div>
      </div>
    </article>
  )
}

export default RecipeCardCompact