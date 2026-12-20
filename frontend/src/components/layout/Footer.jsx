import { Link } from 'react-router-dom'
import Logo from '../common/Logo'
import PageContainer from './PageContainer'

const footerGroups = [
  {
    heading: 'Discover',
    links: [
      { label: 'Explore Recipes', to: '/explore' },
      { label: 'Ingredient Search', to: '/explore?mode=ingredients' },
    ],
  },
  {
    heading: 'Plan & Cook',
    links: [
      { label: 'Meal Planner', to: '/meal-planner' },
      { label: 'Shopping List', to: '/shopping-list' },
      { label: 'Share a Recipe', to: '/recipes/new' },
    ],
  },
  {
    heading: 'Account',
    links: [
      { label: 'Login', to: '/login' },
      { label: 'Join / Sign Up', to: '/register' },
      { label: 'About CookShare', to: '/about' },
    ],
  },
]

function Footer() {
  return (
    <footer className="border-t border-line bg-canvas">
      <PageContainer className="py-12">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              A warm community for sharing homemade recipes, planning weekly meals, and cooking from
              what you have.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footerGroups.map((group) => (
              <nav key={group.heading} aria-label={group.heading}>
                <h2 className="font-sans text-sm font-semibold">{group.heading}</h2>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-sm text-ink-muted transition-colors hover:text-primary-dark"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <p className="mt-10 border-t border-line pt-6 text-sm text-ink-muted">
          © {new Date().getFullYear()} CookShare. Made for home cooks.
        </p>
      </PageContainer>
    </footer>
  )
}

export default Footer
