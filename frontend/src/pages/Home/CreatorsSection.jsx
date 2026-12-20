import PageContainer from '../../components/layout/PageContainer'
import SectionHeader from '../../components/common/SectionHeader'
import EmptyState from '../../components/common/EmptyState'
import CreatorCard from '../../components/common/CreatorCard'

const gridClass = 'mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'

function CreatorsSection({ creators, isLoading, onToggleFollow }) {
  return (
    <section id="creators" className="pb-12 md:pb-16">
      <PageContainer>
        <SectionHeader
          title="Popular creators"
          subtitle="Home cooks whose recipes our community saves most."
        />

        {isLoading ? (
          <div className={gridClass} aria-hidden="true">
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className="h-52 animate-pulse rounded-lg border border-line bg-surface" />
            ))}
          </div>
        ) : creators.length === 0 ? (
          <div className="mt-8">
            <EmptyState
              title="No creators yet"
              message="Once people start publishing, the cooks with the most saved recipes will appear here."
            />
          </div>
        ) : (
          <div className={gridClass}>
            {creators.map((creator) => (
              <CreatorCard key={creator.id} creator={creator} onToggleFollow={onToggleFollow} />
            ))}
          </div>
        )}
      </PageContainer>
    </section>
  )
}

export default CreatorsSection