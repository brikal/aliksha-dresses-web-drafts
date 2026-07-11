/*
 * PageWrapper — wraps every page with fade-in animation and scroll-to-top
 */

import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function PageWrapper({ children, className = '' }) {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <main className={`page-enter min-h-screen ${className}`}>
      {children}
    </main>
  )
}
