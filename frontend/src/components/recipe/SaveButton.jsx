import { Bookmark } from 'lucide-react'

function SaveButton({ isSaved, onClick, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isSaved}
      aria-label={isSaved ? 'Remove from favourites' : 'Save to favourites'}
      className={`flex size-9 items-center justify-center rounded-full bg-card text-ink shadow-sm transition-colors hover:text-primary-dark ${className}`}
    >
      <Bookmark size={18} className={isSaved ? 'fill-current text-primary-dark' : ''} />
    </button>
  )
}

export default SaveButton