// Grey placeholder with the same shape as RecipeCard, so the page doesn't jump when data arrives.
function RecipeCardSkeleton() {
  return (
    <div
      className="animate-pulse overflow-hidden rounded-lg border border-line bg-card"
      aria-hidden="true"
    >
      <div className="aspect-4/3 bg-surface" />
      <div className="space-y-3 p-4">
        <div className="h-4 w-1/3 rounded bg-surface" />
        <div className="h-5 w-4/5 rounded bg-surface" />
        <div className="h-4 w-full rounded bg-surface" />
        <div className="h-4 w-2/3 rounded bg-surface" />
      </div>
    </div>
  )
}

export default RecipeCardSkeleton