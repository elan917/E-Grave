import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'

const navLinks = [
  { path: '/home', label: 'Rooms' },
  { path: '/universe', label: 'Universe' },
  { path: '/about', label: 'About' }
]

export default function Navigation() {
  const location = useLocation()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 md:px-12">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="relative group">
          <motion.div
            className="flex items-center gap-3"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <svg className="w-8 h-8" viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
              <circle cx="50" cy="50" r="25" stroke="currentColor" strokeWidth="1" opacity="0.3" />
              <circle cx="50" cy="50" r="10" fill="currentColor" opacity="0.6" />
            </svg>
            <span className="font-display text-xl tracking-wide text-echo-cream">EchoRoom</span>
          </motion.div>
        </Link>

        <div className="flex items-center gap-8">
          {navLinks.map(({ path, label }) => {
            const isActive = location.pathname === path
            return (
              <Link
                key={path}
                to={path}
                className="relative group"
              >
                <span className={`
                  font-body text-sm tracking-wide transition-colors duration-300
                  ${isActive ? 'text-echo-cream' : 'text-echo-mist hover:text-echo-cream'}
                `}>
                  {label}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-px bg-echo-cream"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
                <span className="absolute -bottom-1 left-0 right-0 h-px bg-echo-cream scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
