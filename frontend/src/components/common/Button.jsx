import { Link } from 'react-router-dom'

const base =
  'inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark ' +
  'disabled:pointer-events-none disabled:opacity-50'

const variants = {
  primary: 'bg-primary text-white hover:bg-primary-dark',
  secondary: 'border border-line bg-card text-ink hover:bg-surface',
  ghost: 'text-ink hover:text-primary-dark',
}

const sizes = {
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-base',
}

// Renders a router <Link> when `to` is given, so navigation buttons stay real links.
function Button({ variant = 'primary', size = 'md', to, className = '', ...props }) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  if (to) {
    return <Link to={to} className={classes} {...props} />
  }
  return <button type="button" className={classes} {...props} />
}

export default Button
