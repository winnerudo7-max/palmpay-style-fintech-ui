import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

const FAQS = [
  {
    q: 'Are there really ₦0 transfer fees in this app?',
    a: 'All transfers shown inside the PayPulse interactive wallet mockup display ₦0 fees purely as a design demonstration inspired by fee-free consumer wallets. No real bank transfers take place.',
  },
  {
    q: 'How does the Savings & Cashback Estimator calculate returns?',
    a: 'The estimator runs a simple client-side compound interest formula based on the illustrative annual rate you choose (12% p.a. Flex Vault or 15% p.a. Target Lock) plus a capped mock cashback bonus. Actual savings yields in real-world products differ.',
  },
  {
    q: 'Does the Quick Bill Preview charge my phone, meter, or smartcard?',
    a: 'No. Every provider list, package amount, reference number, and confirmation receipt is generated locally in your browser. Please only use sample or placeholder numbers.',
  },
  {
    q: 'Is PayPulse affiliated with PalmPay or licensed as a bank?',
    a: 'No. PayPulse is an unofficial educational and portfolio UI project inspired by modern fintech design patterns. It is not affiliated with PalmPay and makes no regulatory licensing claims.',
  },
  {
    q: 'What security practices does this demo illustrate?',
    a: 'The Security & Trust section highlights common industry concepts—encrypted transport, biometric/PIN confirmation flows, card freeze controls, and instant alerts—using generic demo labels rather than claiming live compliance audits.',
  },
]

export function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  return (
    <section id="faq" className="bg-[#FAF8FF] py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#6324F5]">FAQ</p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#111827] sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#4B5563]">
            Quick answers about fees, transfers, savings projections, and how this client-side
            fintech portfolio demo works.
          </p>
        </div>

        <div className="space-y-3 lg:col-span-8">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx
            return (
              <div
                key={item.q}
                className={`overflow-hidden rounded-2xl border bg-white transition ${
                  isOpen
                    ? 'border-[#DCD1FF] shadow-[0_12px_30px_-16px_rgba(99,36,245,0.2)]'
                    : 'border-[#ECE8F8] hover:border-[#DCD1FF]'
                }`}
              >
                <button
                  type="button"
                  id={`faq-trigger-${idx}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                >
                  <span className="text-base font-bold text-[#111827]">{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#6324F5] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${idx}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${idx}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm leading-relaxed text-[#4B5563]">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
