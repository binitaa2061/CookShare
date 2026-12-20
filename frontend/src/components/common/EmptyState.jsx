import Button from './Button'

function EmptyState({ title, message, actionLabel, actionTo, children }) {
  return (
    <div className="rounded-lg border border-dashed border-line bg-card px-6 py-12 text-center">
      <h3 className="font-heading text-xl font-semibold">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted">{message}</p>
      {actionTo && (
        <Button to={actionTo} className="mt-6">
          {actionLabel}
        </Button>
      )}
      {children && <div className="mt-6">{children}</div>}
    </div>
  )
}

export default EmptyState