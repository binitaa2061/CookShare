import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PageContainer from '../../components/layout/PageContainer'
import SearchBar from '../../components/common/SearchBar'

// Shortcuts for the search box, not recipe data. Each one opens an ingredient search.
const ingredientShortcuts = [
  { label: 'Tomato & Garlic', query: 'tomato,garlic' },
  { label: 'Chickpeas', query: 'chickpeas' },
  { label: 'Salmon & Lemon', query: 'salmon,lemon' },
]

function HeroSection() {
  const navigate = useNavigate() // lets us change the URL from code
  const [query, setQuery] = useState('') // useState keeps the typed text

  const handleSearch = () => {
    const text = query.trim()
    if (!text) {
      navigate('/explore')
      return
    }
    // The hero has one input for both modes: a comma means a list of ingredients.
    const mode = text.includes(',') ? 'ingredients' : 'recipes'
    const params = new URLSearchParams({ mode, q: text }) // builds ?mode=...&q=... safely
    navigate(`/explore?${params}`)
  }

  return (
    <section className="py-10 md:py-16">
      <PageContainer className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <div>
          <p className="flex items-center gap-2 text-xs font-semibold tracking-widest text-primary-dark uppercase">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            Community cookbook
          </p>

          <h1 className="mt-5 text-4xl leading-tight font-semibold md:text-5xl">
            Cook from the heart, share at the table.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted md:text-lg">
            Discover tested homemade recipes from home cooks around the world, search by the
            ingredients already in your kitchen, and plan your week with ease.
          </p>

          <div className="mt-8 max-w-xl">
            <SearchBar
              value={query}
              onChange={setQuery}
              onSubmit={handleSearch}
              placeholder="Search pasta, or enter ingredients (tomato, garlic, basil)…"
              buttonLabel="Find recipes"
              label="Search recipes or ingredients"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-sm text-ink-muted">Try ingredients:</span>
            {ingredientShortcuts.map((item) => (
              <Link
                key={item.label}
                to={`/explore?mode=ingredients&q=${item.query}`}
                className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium transition-colors hover:border-primary hover:text-primary-dark"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Decorative photo. The cream box shows if the file is missing. */}
        <div className="aspect-4/3 overflow-hidden rounded-lg border border-line bg-surface">
          <img
            src="/images/hero.jpg"
            alt=""
            className="size-full object-cover"
            onError={(event) => {
              event.currentTarget.style.display = 'none'
            }}
          />
        </div>
      </PageContainer>
    </section>
  )
}

export default HeroSection
