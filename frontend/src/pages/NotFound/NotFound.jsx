import Button from '../../components/common/Button'
import PageContainer from '../../components/layout/PageContainer'

function NotFound() {
  return (
    <PageContainer className="py-24 text-center">
      <p className="text-sm font-medium text-primary-dark">404</p>
      <h1 className="mt-2 text-4xl font-semibold">Page not found</h1>
      <p className="mt-3 text-ink-muted">The page you’re looking for doesn’t exist or has moved.</p>
      <Button to="/" size="lg" className="mt-8">
        Back to home
      </Button>
    </PageContainer>
  )
}

export default NotFound
