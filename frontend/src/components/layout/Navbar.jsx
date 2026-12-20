import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from '../common/Logo'
import Button from '../common/Button'
import PageContainer from './PageContainer'

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/explore', label: 'Explore Recipes' },
  { to: '/about', label: 'About' },
]

const desktopLinkClass = ({ isActive }) =>
  `border-b-2 py-1 text-sm font-medium transition-colors ${
    isActive
      ? 'border-primary text-primary-dark'
      : 'border-transparent text-ink-muted hover:text-ink'
  }`

const mobileLinkClass = ({ isActive }) =>
  `block rounded-md px-3 py-3 text-base font-medium ${
    isActive ? 'bg-surface text-primary-dark' : 'text-ink hover:bg-surface'
  }`

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas">
      <PageContainer className="flex h-16 items-center justify-between">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-6 md:flex lg:gap-8">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={desktopLinkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button to="/login" variant="ghost">
            Login
          </Button>
          <Button to="/register">Join / Sign Up</Button>
        </div>

        <button
          type="button"
          className="rounded-md p-2 text-ink hover:bg-surface md:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </PageContainer>

      {menuOpen && (
        <div id="mobile-menu" className="border-t border-line bg-canvas md:hidden">
          <PageContainer className="py-4">
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={mobileLinkClass}
                  onClick={closeMenu}
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
            <div className="mt-4 flex flex-col gap-2 border-t border-line pt-4">
              <Button to="/login" variant="secondary" onClick={closeMenu}>
                Login
              </Button>
              <Button to="/register" onClick={closeMenu}>
                Join / Sign Up
              </Button>
            </div>
          </PageContainer>
        </div>
      )}
    </header>
  )
}

export default Navbar
