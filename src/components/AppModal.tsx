import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Info, Smartphone, X } from 'lucide-react'
import { useEffect } from 'react'

interface AppModalProps {
  open: boolean
  selectedStore: string | null
  onClose: () => void
}

// Deterministic decorative matrix resembling a QR code (placeholder only)
const QR_PATTERN = [
  1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1,
  1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1,
  1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1,
  1, 0, 0, 0, 1, 0, 1, 1, 0, 1, 1,
  1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 0,
  0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 0,
  1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1,
  0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0,
  1, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1,
  1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 0,
  1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1,
]

export function AppModal({ open, selectedStore, onClose }: AppModalProps) {
  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="app-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#111827]/50 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            className="relative z-10 w-full max-w-md rounded-3xl border border-[#E8E1FF] bg-white p-6 shadow-2xl sm:p-7"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-xl p-2 text-[#6B7280] transition hover:bg-[#F5F2FF] hover:text-[#111827] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5F2FF] text-[#6324F5]">
              <Smartphone className="h-6 w-6" />
            </div>

            <h3 id="app-modal-title" className="text-2xl font-bold text-[#111827]">
              {selectedStore ? `PayPulse on ${selectedStore}` : 'Explore the PayPulse Demo'}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
              This is an interactive portfolio and educational UI demonstration inspired by modern
              African fintech apps. No real mobile app download or account sign-up is performed.
            </p>

            <div className="my-6 flex items-center gap-5 rounded-2xl border border-[#E8E1FF] bg-[#F5F2FF] p-4">
              <div
                className="grid shrink-0 grid-cols-11 gap-0.5 rounded-xl bg-white p-2.5 shadow-sm"
                aria-hidden="true"
              >
                {QR_PATTERN.map((cell, idx) => (
                  <span
                    key={idx}
                    className={`h-1.5 w-1.5 rounded-[1px] ${cell ? 'bg-[#111827]' : 'bg-transparent'}`}
                  />
                ))}
              </div>
              <div className="space-y-2 text-xs text-[#374151]">
                <p className="font-semibold text-[#111827]">Sample Preview QR</p>
                <p className="leading-relaxed">
                  Try the live interactive wallet, savings estimator, and bill preview tools right on
                  this page instead.
                </p>
                <span className="inline-flex items-center gap-1 font-medium text-[#059669]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  100% client-side mock data
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2.5 rounded-xl bg-[#F9FAFB] p-3 text-xs text-[#6B7280]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#6324F5]" />
              <span>
                Unofficial demo/portfolio project. Not affiliated with PalmPay. Never enter real bank
                details, PINs, or payment credentials.
              </span>
            </div>

            <div className="mt-5 flex justify-end gap-2.5">
              <a
                href="#bills"
                onClick={onClose}
                className="inline-flex items-center justify-center rounded-xl border border-[#E5E7EB] px-4 py-2.5 text-sm font-semibold text-[#111827] transition hover:bg-[#F5F2FF] hover:text-[#6324F5]"
              >
                Try Bill Preview
              </a>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center rounded-xl bg-[#6324F5] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#5119D4] cursor-pointer"
              >
                Got it
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
