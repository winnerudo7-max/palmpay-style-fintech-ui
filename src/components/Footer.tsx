import type { FormEvent } from 'react'
import { ArrowRight, CheckCircle2, Globe, Mail } from 'lucide-react'
import { useState } from 'react'
import { PayPulseLogo } from './Logo'

const CURRENT_YEAR = new Date().getFullYear()

const FOOTER_COLUMNS = [
  {
    title: 'Personal',
    links: [
      { label: 'Instant Transfers', href: '#services' },
      { label: 'Bills & Data', href: '#bills' },
      { label: 'Savings Estimator', href: '#savings' },
      { label: 'Virtual Cards', href: '#services' },
    ],
  },
  {
    title: 'Business',
    links: [
      { label: 'Merchant POS', href: '#business' },
      { label: 'Business Accounts', href: '#business' },
      { label: 'Daily Settlements', href: '#business' },
    ],
  },
  {
    title: 'Support & Info',
    links: [
      { label: 'Security & Trust', href: '#security' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Demo Notice', href: '#disclaimer' },
    ],
  },
]

function SocialIcons() {
  return (
    <div className="flex items-center gap-2">
      <a
        href="https://github.com/winnerudo7-max/palmpay-style-fintech-ui"
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub repository"
        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#DCD1FF] bg-white text-[#4B5563] transition hover:border-[#6324F5] hover:text-[#6324F5]"
      >
        <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
        </svg>
      </a>
      <a
        href="#footer"
        aria-label="LinkedIn"
        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#DCD1FF] bg-white text-[#4B5563] transition hover:border-[#6324F5] hover:text-[#6324F5]"
      >
        <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      </a>
      <a
        href="#footer"
        aria-label="X (formerly Twitter)"
        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#DCD1FF] bg-white text-[#4B5563] transition hover:border-[#6324F5] hover:text-[#6324F5]"
      >
        <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
        </svg>
      </a>
      <a
        href="#top"
        aria-label="Back to top"
        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#DCD1FF] bg-white text-[#4B5563] transition hover:border-[#6324F5] hover:text-[#6324F5]"
      >
        <Globe className="h-4 w-4" />
      </a>
    </div>
  )
}

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed || !trimmed.includes('@') || !trimmed.includes('.')) {
      setError('Please enter a valid sample email address.')
      return
    }
    setError(null)
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer id="footer" className="border-t border-[#ECE8F8] bg-white pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand + Newsletter */}
          <div className="lg:col-span-5">
            <PayPulseLogo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#4B5563]">
              A clean, mobile-first fintech landing page demo built with React, TypeScript, Tailwind
              CSS, Lucide React, and Framer Motion.
            </p>

            {/* Newsletter mockup (no real backend) */}
            <div className="mt-7 max-w-sm">
              <p className="text-sm font-bold text-[#111827]">Product updates (Mockup)</p>
              <p className="mt-1 text-xs text-[#6B7280]">
                Client-side newsletter form preview—no emails are saved or sent.
              </p>

              {subscribed ? (
                <div className="mt-3 flex items-center gap-2 rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-3 text-xs font-semibold text-[#065F46]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#059669]" />
                  <span>Subscribed in demo mode! Thanks for trying the form.</span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-3 flex gap-2" noValidate>
                  <div className="relative flex-1">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
                    <label htmlFor="newsletter-email" className="sr-only">
                      Sample email address
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] py-2.5 pl-10 pr-3 text-sm text-[#111827] outline-none transition focus:border-[#6324F5] focus:bg-white focus:ring-3 focus:ring-[#6324F5]/15"
                    />
                  </div>
                  <button
                    type="submit"
                    aria-label="Subscribe to mock newsletter"
                    className="inline-flex shrink-0 items-center justify-center rounded-xl bg-[#6324F5] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#5119D4] cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
              {error && <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>}
            </div>
          </div>

          {/* Navigation columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="font-sans text-sm font-bold text-[#111827]">{col.title}</h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-[#4B5563] transition hover:text-[#6324F5]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Disclaimer + bottom bar */}
        <div
          id="disclaimer"
          className="mt-14 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#E8E1FF] bg-[#F5F2FF] px-5 py-4 sm:flex-row sm:items-center"
        >
          <p className="text-xs font-semibold leading-relaxed text-[#374151]">
            Unofficial demo/portfolio project. Not affiliated with PalmPay.{' '}
            <span className="font-normal text-[#6B7280]">
              Built strictly for educational demonstration with mock NGN data.
            </span>
          </p>

          <SocialIcons />
        </div>

        <p className="mt-6 text-center text-xs text-[#9CA3AF]">
          © {CURRENT_YEAR} PayPulse Demo UI. Educational portfolio showcase.
        </p>
      </div>
    </footer>
  )
}
