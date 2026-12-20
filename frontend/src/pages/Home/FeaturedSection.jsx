import PageContainer from '../../components/layout/PageContainer'
import SectionHeader from '../../components/common/SectionHeader'
import EmptyState from '../../components/common/EmptyState'
import RecipeCard from '../../components/recipe/RecipeCard'
import RecipeCardSkeleton from '../../components/recipe/RecipeCardSkeleton'

const gridClass = 'mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3'

// "Featured" = most liked published recipes of the last 7 days (the API will do the ranking).
function FeaturedSection({ recipes, isLoading, onToggleLike, onToggleSave }) {
  return (
    <section className="border-y border-line bg-surface py-12 md:py-16">
      <PageContainer>
        <SectionHeader
          title="Featured recipes"
          subtitle="The most loved dishes from our community this week."
          linkTo="/explore"
          linkLabel="View all recipes"
        />

        {isLoading ? (
          <div className={gridClass}>
            {Array.from({ length: 3 }, (_, index) => (
              <RecipeCardSkeleton key={index} />
            ))}
          </div>
        ) : recipes.length === 0 ? (
          <div className="mt-8">
            <EmptyState
              title="No featured recipes yet"
              message="Recipes that get the most likes this week will appear here. Be the first to share one."
              actionLabel="Share a recipe"
              actionTo="/recipes/new"
            />
          </div>
        ) : (
          <div className={gridClass}>
            {recipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onToggleLike={onToggleLike}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>
        )}
      </PageContainer>
    </section>
  )
}

export default FeaturedSection