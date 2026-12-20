import PageContainer from '../../components/layout/PageContainer'
import Button from '../../components/common/Button'

function CtaBanner() {
  return (
    <section className="pb-16 md:pb-20">
      <PageContainer>
        <div className="flex flex-col gap-6 rounded-lg border border-line bg-surface p-6 md:flex-row md:items-center md:justify-between md:p-10">
          <div className="max-w-xl">
            <h2 className="text-2xl font-semibold md:text-3xl">Have a dish everyone asks you for?</h2>
            <p className="mt-3 text-ink-muted">
              Publish your own recipes with step-by-step instructions, automatic serving scaling,
              and one-click shopping lists for fellow home cooks.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:shrink-0">
            <Button to="/explore" variant="secondary" size="lg">
              Explore recipes
            </Button>
            <Button to="/recipes/new" size="lg">
              Share a recipe
            </Button>
          </div>
        </div>
      </PageContainer>
    </section>
  )
}

export default CtaBanner