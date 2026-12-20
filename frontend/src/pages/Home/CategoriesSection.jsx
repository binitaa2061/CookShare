import PageContainer from '../../components/layout/PageContainer'
import SectionHeader from '../../components/common/SectionHeader'
import EmptyState from '../../components/common/EmptyState'
import CategoryTile from '../../components/recipe/CategoryTile'

const gridClass = 'mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4'

function CategoriesSection({ categories, isLoading }) {
  return (
    <section className="py-12 md:py-16">
      <PageContainer>
        <SectionHeader
          title="Browse by food categories"
          subtitle="Jump straight to what you feel like cooking tonight."
        />

        {isLoading ? (
          <div className={gridClass} aria-hidden="true">
            {Array.from({ length: 8 }, (_, index) => (
              <div key={index} className="h-18 animate-pulse rounded-lg border border-line bg-surface" />
            ))}
          </div>
        ) : categories.length === 0 ? (
          <div className="mt-8">
            <EmptyState
              title="No categories yet"
              message="Categories will show up here once recipes are organised."
            />
          </div>
        ) : (
          <div className={gridClass}>
            {categories.map((category) => (
              <CategoryTile key={category.id} category={category} />
            ))}
          </div>
        )}
      </PageContainer>
    </section>
  )
}

export default CategoriesSection