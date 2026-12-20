import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import Avatar from './Avatar'
import Button from './Button'

// creator = { id, username, displayName, avatarUrl, bio, recipeCount, isFollowing }
function CreatorCard({ creator, onToggleFollow }) {
  const { username, displayName, avatarUrl, bio, recipeCount, isFollowing } = creator

  return (
    <article className="flex flex-col items-center rounded-lg border border-line bg-card p-5 text-center">
      <Link to={`/users/${username}`} className="flex flex-col items-center">
        <Avatar name={displayName} imageUrl={avatarUrl} size="lg" />
        <h3 className="mt-3 font-heading text-lg font-semibold hover:text-primary-dark">
          {displayName}
        </h3>
      </Link>

      <p className="mt-1 line-clamp-1 text-sm text-ink-muted">
        {bio ? `${bio} · ` : ''}
        {recipeCount} {recipeCount === 1 ? 'recipe' : 'recipes'}
      </p>

      <Button
        variant="secondary"
        className="mt-4 w-full"
        aria-pressed={isFollowing}
        onClick={() => onToggleFollow?.(creator)}
      >
        {isFollowing && <Check size={16} aria-hidden="true" />}
        {isFollowing ? 'Following' : 'Follow'}
      </Button>
    </article>
  )
}

export default CreatorCard