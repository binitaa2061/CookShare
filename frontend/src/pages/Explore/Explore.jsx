import { useState } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import PageContainer from '../../components/layout/PageContainer'
import Button from '../../components/common/Button'
import EmptyState from '../../components/common/EmptyState'
import Pagination from '../../components/common/Pagination'
import RecipeCard from '../../components/recipe/RecipeCard'
import RecipeCardSkeleton from '../../components/recipe/RecipeCardSkeleton'
import { useExploreParams } from '../../hooks/useExploreParams'
import { splitIngredients } from '../../utils/search'
import SearchModeToggle from './SearchModeToggle'
import ExploreSearch from './ExploreSearch'
import FilterPanel from './FilterPanel'
import FilterDrawer from './FilterDrawer'

const pageSize = 12

const sortOptions = [
  { value: 'popular', label: 'Most popular' },
  { value: 'newest', label: 'Newest' },
  { value: 'quickest', label: 'Quickest' },
]

function Explore() {
  const { filters, update, resetFilters, clearAll } = useExploreParams()
  const [drawerOpen, setDrawerOpen] = useState(false)

  // Placeholders until the API is connected
  const categories = []
  const cuisines = []
  const recipes = []
  const total = 0
  const isLoading = false

  const activeFilterCount =
    filters.categories.length +
    filters.cuisines.length +
    filters.difficulties.length +
    (filters.time ? 1 : 0)
  const isSearching = Boolean(filters.q) || activeFilterCount > 0
  const totalPages = Math.ceil(total / pageSize)
  const isIngredientSearch = filters.mode === 'ingredients' && Boolean(filters.q)

  const shownQuery =
    filters.mode === 'ingredients' ? splitIngredients(filters.q).join(', ') : filters.q
  const heading = filters.q ? `Results for “${shownQuery}”` : 'Explore recipes'
  const subtitle = isIngredientSearch
    ? 'Ranked by how many pantry ingredients each recipe uses.'
    : 'Browse by dish, cuisine, time, or the ingredients sitting in your kitchen.'

  const filterPanel = (
    <FilterPanel
      filters={filters}
      categories={categories}
      cuisines={cuisines}
      canReset={activeFilterCount > 0}
      onChange={update}
      onReset={resetFilters}
    />
  )

  return (
    <PageContainer className="py-8 md:py-12">
      <header className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-semibold md:text-4xl">{heading}</h1>
          <p className="mt-2 text-ink-muted">{subtitle}</p>
        </div>
        <SearchModeToggle mode={filters.mode} onChange={(mode) => update({ mode, q: '' })} />
      </header>

      <div className="mt-6">
        <ExploreSearch
          key={`${filters.mode}:${filters.q}`}
          mode={filters.mode}
          query={filters.q}
          onSearch={(q) => update({ q })}
        />
      </div>

      <div className="mt-8 grid gap-8 border-t border-line pt-8 lg:grid-cols-[17rem_1fr]">
        <aside className="hidden h-fit rounded-lg border border-line bg-card p-5 lg:block">
          {filterPanel}
        </aside>

        <section aria-label="Recipe results">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Button variant="secondary" className="lg:hidden" onClick={() => setDrawerOpen(true)}>
                <SlidersHorizontal size={16} aria-hidden="true" />
                Filters{activeFilterCount > 0 && ` (${activeFilterCount})`}
              </Button>
              {total > 0 && (
                <p className="text-sm text-ink-muted">
                  Showing <strong className="font-semibold text-ink">{recipes.length}</strong> of{' '}
                  {total} recipes
                </p>
              )}
            </div>

            <label className="flex items-center gap-2 text-sm text-ink-muted">
              Sort by
              <select
                value={filters.sort}
                onChange={(event) => update({ sort: event.target.value })}
                className="h-10 rounded-md border border-line bg-card px-3 text-sm text-ink"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="mt-6">
            {isLoading ? (
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }, (_, index) => (
                  <RecipeCardSkeleton key={index} />
                ))}
              </div>
            ) : recipes.length === 0 ? (
              isSearching ? (
                <EmptyState
                  title="No recipes found"
                  message="Try different words, or remove a few filters."
                >
                  <Button variant="secondary" onClick={clearAll}>
                    Clear search and filters
                  </Button>
                </EmptyState>
              ) : (
                <EmptyState
                  title="No recipes published yet"
                  message="Be the first to share a recipe with the community."
                  actionLabel="Share a recipe"
                  actionTo="/recipes/new"
                />
              )
            ) : (
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {recipes.map((recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
              </div>
            )}
          </div>

          <Pagination
            page={filters.page}
            totalPages={totalPages}
            onChange={(page) => update({ page: page === 1 ? '' : page })}
          />
        </section>
      </div>

      <FilterDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        {filterPanel}
      </FilterDrawer>
    </PageContainer>
  )
}

export default Explore