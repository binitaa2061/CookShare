import { useEffect } from 'react'
import { X } from 'lucide-react'
import Button from '../../components/common/Button'

// Phone and tablet version of the filter sidebar
function FilterDrawer({ open, onClose, children }) {
  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <button
        type="button"
        aria-label="Close filters"
        onClick={onClose}
        className="absolute inset-0 bg-ink/40"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Filters"
        className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-canvas"
      >
        <div className="flex justify-end border-b border-line px-4 py-2">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="rounded-md p-2 hover:bg-surface"
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">{children}</div>
        <div className="border-t border-line p-4">
          <Button className="w-full" onClick={onClose}>
            Show results
          </Button>
        </div>
      </div>
    </div>
  )
}

export default FilterDrawer