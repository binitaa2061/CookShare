import { formatDifficulty } from '../../utils/formatters'

const timeOptions = [
  { value: '', label: 'Any time' },
  { value: 'lt20', label: 'Under 20 min' },
  { value: 'lt45', label: 'Under 45 min' },
  { value: 'lt60', label: 'Under 1 hour' },
  { value: 'gte60', label: '1 hour or more' },
]

const difficulties = ['easy', 'medium', 'hard']

const toggleValue = (list, value) =>
  list.includes(value) ? list.filter((item) => item !== value) : [...list, value]

function Group({ title, children }) {
  return (
    <fieldset className="mt-6">
      <legend className="mb-3 text-sm font-semibold">{title}</legend>
      {children}
    </fieldset>
  )
}

function Chip({ active, onClick, children }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full border px-3 py-1 text-sm transition-colors ${
        active
          ? 'border-primary bg-primary-light/40 font-medium text-ink'
          : 'border-line bg-card text-ink-muted hover:border-primary'
      }`}
    >
      {children}
    </button>
  )
}

function FilterPanel({ filters, categories, cuisines, canReset, onChange, onReset }) {
  return (
    <div>
      <div className="flex items-center justify-between border-b border-line pb-4">
        <h2 className="font-heading text-lg font-semibold">Filters</h2>
        <button
          type="button"
          onClick={onReset}
          disabled={!canReset}
          className="text-sm font-medium text-primary-dark hover:underline disabled:pointer-events-none disabled:opacity-40"
        >
          Reset all
        </button>
      </div>

      <Group title="Category">
        {categories.length === 0 ? (
          <p className="text-sm text-ink-muted">No categories yet</p>
        ) : (
          <div className="space-y-2.5">
            {categories.map((category) => (
              <label key={category.id} className="flex cursor-pointer items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  className="size-4 accent-primary"
                  checked={filters.categories.includes(category.slug)}
                  onChange={() =>
                    onChange({ category: toggleValue(filters.categories, category.slug) })
                  }
                />
                {category.name}
              </label>
            ))}
          </div>
        )}
      </Group>

      <Group title="Cuisine">
        {cuisines.length === 0 ? (
          <p className="text-sm text-ink-muted">No cuisines yet</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {cuisines.map((cuisine) => (
              <Chip
                key={cuisine.id}
                active={filters.cuisines.includes(cuisine.slug)}
                onClick={() => onChange({ cuisine: toggleValue(filters.cuisines, cuisine.slug) })}
              >
                {cuisine.name}
              </Chip>
            ))}
          </div>
        )}
      </Group>

      <Group title="Cooking time">
        <div className="space-y-2.5">
          {timeOptions.map((option) => (
            <label key={option.value} className="flex cursor-pointer items-center gap-3 text-sm">
              <input
                type="radio"
                name="time"
                className="size-4 accent-primary"
                checked={filters.time === option.value}
                onChange={() => onChange({ time: option.value })}
              />
              {option.label}
            </label>
          ))}
        </div>
      </Group>

      <Group title="Difficulty">
        <div className="flex flex-wrap gap-2">
          {difficulties.map((level) => (
            <Chip
              key={level}
              active={filters.difficulties.includes(level)}
              onClick={() => onChange({ difficulty: toggleValue(filters.difficulties, level) })}
            >
              {formatDifficulty(level)}
            </Chip>
          ))}
        </div>
      </Group>
    </div>
  )
}

export default FilterPanel