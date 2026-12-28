import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { PayPulseLogo } from './Logo'

interface NavbarProps {
  onOpenAppModal: () => void
}

const NAV_LINKS = [
  { label: 'Personal', href: '#services' },
  { label: 'Business', href: '#business' },
  { label: 'Bills & Data', href: '#bills' },
  { label: 'Savings', href: '#savings' },
  { label: 'FAQ', href: '#faq' },
]

export function Navbar({ onOpenAppModal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'border-b border-[#E8E1FF] bg-white/92 shadow-[0_8px_30px_rgba(17,24,39,0.04)] backdrop-blur-md'
          : 'border-b border-transparent bg-white/80 backdrop-blur-sm'
      }`}
    >
      <nav
        className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8"
        aria-label="Primary navigation"
      >
        <a
          href="#top"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6324F5] rounded-xl"
          aria-label="PayPulse home"
        >
          <PayPulseLogo />
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#374151] transition hover:text-[#6324F5]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#savings"
            className="rounded-xl px-4 py-2 text-sm font-semibold text-[#6324F5] transition hover:bg-[#F5F2FF]"
          >
            Calculator
          </a>
          <button
            type="button"
            id="nav-get-app"
            onClick={onOpenAppModal}
            className="rounded-xl bg-[#6324F5] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(99,36,245,0.5)] transition hover:-translate-y-0.5 hover:bg-[#5119D4] cursor-pointer"
          >
            Get the App
          </button>
        </div>

        <button
          type="button"
          id="mobile-menu-toggle"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] text-[#111827] transition hover:bg-[#F5F2FF] lg:hidden cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-b border-[#E8E1FF] bg-white lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 pb-5 pt-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-base font-medium text-[#111827] transition hover:bg-[#F5F2FF] hover:text-[#6324F5]"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenAppModal()
                }}
                className="mt-2 w-full rounded-xl bg-[#6324F5] px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#5119D4] cursor-pointer"
              >
                Get the App
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
