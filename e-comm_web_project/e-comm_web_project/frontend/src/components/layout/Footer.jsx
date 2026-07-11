/*
 * Footer — Brand info, quick links, contact details
 */

import { Link } from 'react-router-dom'
import { MapPin, Mail, Phone } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-navy text-white/80 pt-16 pb-24 md:pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="md:col-span-1">
          <h3 className="font-display text-2xl text-white mb-3 tracking-wide">ALIKSHA</h3>
          <p className="font-body text-sm leading-relaxed text-white/60">
            Dedicated Ladies Wear Manufacturer, Supplier, and Exporter.
            Exclusiveness and stringent quality since 2018.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-body text-sm uppercase tracking-widest text-gold mb-4">Quick Links</h4>
          <ul className="space-y-2 font-body text-sm">
            {[
              { label: 'Shop All', href: '/products' },
              { label: 'Sarees', href: '/categories/sarees' },
              { label: 'Dress Material', href: '/categories/cotton-printed-suit-piece' },
              { label: 'Wholesale', href: '/wholesale' },
              { label: 'About Us', href: '/about' },
            ].map(link => (
              <li key={link.label}>
                <Link to={link.href} className="hover:text-gold transition-colors duration-200">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="font-body text-sm uppercase tracking-widest text-gold mb-4">Categories</h4>
          <ul className="space-y-2 font-body text-sm">
            {[
              { label: 'Bandhani Sarees', href: '/categories/bandhani-sarees' },
              { label: 'Cotton Batik', href: '/categories/cotton-wax-batik' },
              { label: 'Designer Work', href: '/categories/designer-work-dresses' },
              { label: 'Kurtis', href: '/categories/ready-made-suit-pieces-kurtis' },
            ].map(link => (
              <li key={link.label}>
                <Link to={link.href} className="hover:text-gold transition-colors duration-200">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-body text-sm uppercase tracking-widest text-gold mb-4">Contact</h4>
          <ul className="space-y-3 font-body text-sm">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
              <span>Near Navagadh Railway Station, Navagadh (Jetpur), Rajkot, Gujarat — 360370</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-gold shrink-0" />
              <a href="mailto:alikshadresses@gmail.com" className="hover:text-gold transition-colors">
                alikshadresses@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-gold shrink-0" />
              <a href="tel:+919375711330" className="hover:text-gold transition-colors">
                +91 93757 11330
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-6 border-t border-white/10">
        <p className="font-body text-xs text-white/40 text-center">
          © {new Date().getFullYear()} ALIKSHA Dresses & Kurtis. All Rights Reserved. | Jetpur, Gujarat
        </p>
      </div>
    </footer>
  )
}
