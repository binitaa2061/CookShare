import Button from './Button'

// Shown when a section has no records yet. Reused on every list page.
function EmptyState({ title, message, actionLabel, actionTo }) {
  return (
    <div className="rounded-lg border border-dashed border-line bg-card px-6 py-12 text-center">
      <h3 className="font-heading text-xl font-semibold">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted">{message}</p>
      {actionTo && (
        <Button to={actionTo} className="mt-6">
          {actionLabel}
        </Button>
      )}
    </div>
  )
}

export default EmptyState