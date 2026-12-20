const modes = [
  { value: 'recipes', label: 'By recipe name' },
  { value: 'ingredients', label: 'By ingredients' },
]

function SearchModeToggle({ mode, onChange }) {
  return (
    <div
      role="group"
      aria-label="Search mode"
      className="inline-flex rounded-lg border border-line bg-surface p-1"
    >
      {modes.map((item) => (
        <button
          key={item.value}
          type="button"
          aria-pressed={mode === item.value}
          onClick={() => onChange(item.value)}
          className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
            mode === item.value ? 'bg-card text-ink shadow-sm' : 'text-ink-muted hover:text-ink'
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}

export default SearchModeToggle