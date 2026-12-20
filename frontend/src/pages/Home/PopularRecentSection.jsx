import { Link } from 'react-router-dom'
import PageContainer from '../../components/layout/PageContainer'
import EmptyState from '../../components/common/EmptyState'
import RecipeCardCompact from '../../components/recipe/RecipeCardCompact'
import RecipeListItem from '../../components/recipe/RecipeListItem'

function ColumnHeader({ title, linkTo, linkLabel }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
      <h2 className="text-2xl font-semibold md:text-3xl">{title}</h2>
      <Link to={linkTo} className="shrink-0 text-sm font-medium text-primary-dark hover:underline">
        {linkLabel}
      </Link>
    </div>
  )
}

function PopularRecentSection({ popular, recent, isLoading, onToggleLike, onToggleSave }) {
  return (
    <section className="pb-12 md:pb-16">
      <PageContainer className="grid gap-12 lg:grid-cols-5 lg:gap-8">
        <div className="lg:col-span-3">
          <ColumnHeader title="Popular recipes" linkTo="/explore?sort=popular" linkLabel="See top 50" />

          <div className="mt-6">
            {isLoading ? (
              <div className="grid gap-6 sm:grid-cols-2" aria-hidden="true">
                {[0, 1].map((item) => (
                  <div key={item} className="h-72 animate-pulse rounded-lg border border-line bg-surface" />
                ))}
              </div>
            ) : popular.length === 0 ? (
              <EmptyState
                title="Nothing popular yet"
                message="The most liked recipes of all time will be listed here."
              />
            ) : (
              <div className="grid gap-6 sm:grid-cols-2">
                {popular.map((recipe) => (
                  <RecipeCardCompact
                    key={recipe.id}
                    recipe={recipe}
                    onToggleLike={onToggleLike}
                    onToggleSave={onToggleSave}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-2">
          <ColumnHeader title="Recently published" linkTo="/explore?sort=newest" linkLabel="See newest" />

          <div className="mt-6">
            {isLoading ? (
              <div className="h-72 animate-pulse rounded-lg border border-line bg-surface" aria-hidden="true" />
            ) : recent.length === 0 ? (
              <EmptyState
                title="No recipes published yet"
                message="Newly published recipes will appear here."
                actionLabel="Share a recipe"
                actionTo="/recipes/new"
              />
            ) : (
              <ul className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-card">
                {recent.map((recipe) => (
                  <RecipeListItem key={recipe.id} recipe={recipe} />
                ))}
              </ul>
            )}
          </div>
        </div>
      </PageContainer>
    </section>
  )
}

export default PopularRecentSection