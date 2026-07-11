/*
 * Navbar — Desktop Top Bar + Mobile Bottom Tab Bar
 *
 * MOBILE-FIRST DESIGN:
 * On mobile: shows a slim top bar + fixed bottom tab bar (thumb-friendly)
 * On desktop (md+): shows a full navigation header
 *
 * This follows the pattern used by every major shopping app
 * (Amazon, Myntra, Flipkart) for mobile navigation.
 */

import { useState } from 'react'
import { Home, Search, ShoppingBag, Heart, User } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useCartStore } from '../../store/useCartStore'
import { useAuthStore } from '../../store/useAuthStore'
import { useCartDrawerStore } from '../../store/useCartDrawerStore'

export default function Navbar() {
  const { count } = useCartStore()
  const { user, isAuthenticated } = useAuthStore()
  const { pathname } = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const openCart = useCartDrawerStore((s) => s.open)

  const tabs = [
    { icon: Home, label: 'Home', href: '/' },
    { icon: Search, label: 'Shop', href: '/products' },
    { icon: ShoppingBag, label: 'Cart', href: null, badge: count, onClick: openCart },
    { icon: Heart, label: 'Wishlist', href: '/account?tab=wishlist' },
    { icon: User, label: 'Account', href: isAuthenticated ? '/account' : '/login' },
  ]

  const navLinks = [
    { label: 'Shop', href: '/products' },
    { label: 'Sarees', href: '/categories/sarees' },
    { label: 'Dress Material', href: '/categories/cotton-printed-suit-piece' },
    { label: 'Wholesale', href: '/wholesale' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ]

  if (user?.is_staff) {
    navLinks.push({ label: 'Dashboard', href: '/admin-dashboard' })
  }

  return (
    <>
      {/* ============ DESKTOP NAVBAR ============ */}
      <header className="hidden md:flex items-center justify-between px-8 py-4 bg-surface/80 backdrop-blur-md sticky top-0 z-50 border-b border-border/40 transition-colors duration-300">
        <Link to="/" className="flex items-center gap-3">
          <span className="font-display text-2xl text-navy tracking-wide font-semibold">ALIKSHA</span>
        </Link>

        <nav className="flex gap-8 font-body text-navy/80 text-sm tracking-wide font-medium">
          {navLinks.map(item => (
            <Link
              key={item.label}
              to={item.href}
              className={`relative py-1 transition-colors duration-200 hover:text-teal ${
                pathname === item.href ? 'text-teal font-semibold' : ''
              } after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-teal after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex gap-5 items-center">
          <button onClick={openCart} className="relative group p-1.5 rounded-full hover:bg-off-white/85 transition-colors cursor-pointer" aria-label="Open bag">
            <ShoppingBag className="text-navy/80 group-hover:text-teal transition-colors" size={22} />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 bg-teal text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center shadow-sm">
                {count}
              </span>
            )}
          </button>
          <Link to={isAuthenticated ? '/account' : '/login'} className="p-1.5 rounded-full hover:bg-off-white/85 transition-colors">
            <User className="text-navy/80 hover:text-teal transition-colors" size={22} />
          </Link>
        </div>
      </header>

      {/* ============ MOBILE TOP BAR ============ */}
      <header className="md:hidden flex items-center justify-between px-4 py-3 bg-surface/85 backdrop-blur-md sticky top-0 z-50 border-b border-border/40">
        <Link to="/">
          <span className="font-display text-xl text-navy tracking-wide font-semibold">ALIKSHA</span>
        </Link>
        <div className="flex items-center gap-4">
          <button onClick={openCart} className="relative p-1 cursor-pointer" aria-label="Open bag">
            <ShoppingBag className="text-navy/80" size={22} />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 bg-teal text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center shadow-sm">
                {count}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* ============ MOBILE BOTTOM TAB BAR ============ */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-surface border-t border-border flex justify-around py-2 safe-area-bottom"
           style={{ boxShadow: '0 -2px 12px rgba(0,0,0,0.06)' }}>
        {tabs.map(({ icon: Icon, label, href, badge, onClick }) => {
          const active = pathname === href || (href === '/products' && pathname.startsWith('/products'))
          const content = (
            <div className={`flex flex-col items-center gap-0.5 relative min-w-[48px]`}>
              <div className="relative">
                <Icon size={22} className={`transition-colors ${active ? 'text-teal' : 'text-muted'}`} />
                {badge > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-gold text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {badge}
                  </span>
                )}
              </div>
              <span className={`text-[10px] font-body ${active ? 'text-teal font-semibold' : 'text-muted'}`}>
                {label}
              </span>
            </div>
          )
          return onClick ? (
            <button key={label} onClick={onClick}>{content}</button>
          ) : (
            <Link key={label} to={href}>{content}</Link>
          )
        })}
      </nav>
    </>
  )
}
