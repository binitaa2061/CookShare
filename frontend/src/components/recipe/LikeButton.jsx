import { Heart } from 'lucide-react'

function LikeButton({ isLiked, count, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isLiked}
      aria-label={isLiked ? 'Unlike this recipe' : 'Like this recipe'}
      className="flex items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-primary-dark"
    >
      <Heart size={16} className={isLiked ? 'fill-current text-primary-dark' : ''} />
      {count}
    </button>
  )
}

export default LikeButton