import { Link } from 'react-router-dom'
import { CookingPot } from 'lucide-react'

// The icon is a stand-in until the exported Stitch logo is available.
function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="CookShare home">
      <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-white">
        <CookingPot size={18} aria-hidden="true" />
      </span>
      <span className="font-heading text-xl font-semibold">CookShare</span>
    </Link>
  )
}

export default Logo
