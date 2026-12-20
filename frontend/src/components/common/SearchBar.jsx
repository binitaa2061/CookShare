import { Search } from 'lucide-react'
import Button from './Button'

// Controlled input: the parent owns the text (value/onChange) and decides what submit does.
function SearchBar({ value, onChange, onSubmit, placeholder, buttonLabel = 'Search', label }) {
  const handleSubmit = (event) => {
    event.preventDefault() // stop the browser from reloading the page
    onSubmit()
  }

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className="flex items-center gap-2 rounded-lg border border-line bg-card p-1.5 focus-within:border-primary"
    >
      <Search size={18} className="ml-2 shrink-0 text-ink-muted" aria-hidden="true" />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={label}
        className="h-10 min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
      />
      <Button type="submit" className="shrink-0">
        {buttonLabel}
      </Button>
    </form>
  )
}

export default SearchBar
