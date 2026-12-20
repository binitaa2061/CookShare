import { Link } from 'react-router-dom'
import Avatar from '../common/Avatar'
import LikeButton from './LikeButton'
import SaveButton from './SaveButton'
import { formatDifficulty, formatDuration } from '../../utils/formatters'

function RecipeCard({ recipe, onToggleLike, onToggleSave }) {
  const { id, title, description, imageUrl, category, totalMinutes, difficulty, author } = recipe

  return (
    <article className="relative flex flex-col overflow-hidden rounded-lg border border-line bg-card">
      <Link to={`/recipes/${id}`} tabIndex={-1} className="block aspect-4/3 bg-surface">
        {imageUrl && <img src={imageUrl} alt="" loading="lazy" className="size-full object-cover" />}
      </Link>

      {/* Kept outside the link, a button inside an anchor is invalid HTML */}
      <SaveButton
        isSaved={recipe.isSaved}
        onClick={() => onToggleSave?.(recipe)}
        className="absolute top-3 right-3"
      />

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

        {description && <p className="mt-1.5 line-clamp-2 text-sm text-ink-muted">{description}</p>}

        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between border-t border-line pt-3">
            <span className="flex min-w-0 items-center gap-2 text-sm text-ink-muted">
              <Avatar name={author.displayName} imageUrl={author.avatarUrl} />
              <span className="truncate">{author.displayName}</span>
            </span>
            <LikeButton
              isLiked={recipe.isLiked}
              count={recipe.likeCount}
              onClick={() => onToggleLike?.(recipe)}
            />
          </div>
        </div>
      </div>
    </article>
  )
}

export default RecipeCard