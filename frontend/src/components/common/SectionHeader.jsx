import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

// Serif title + optional subtitle on the left, optional "view all" link on the right.
function SectionHeader({ title, subtitle, linkTo, linkLabel }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        <h2 className="text-2xl font-semibold md:text-3xl">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-ink-muted md:text-base">{subtitle}</p>}
      </div>
      {linkTo && (
        <Link
          to={linkTo}
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-primary-dark hover:underline"
        >
          {linkLabel}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      )}
    </div>
  )
}

export default SectionHeader