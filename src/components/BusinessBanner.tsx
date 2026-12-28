import { motion } from 'framer-motion'
import { ArrowUpRight, BarChart3, CheckCircle2, CreditCard, Store } from 'lucide-react'

const BUSINESS_PERKS = [
  'Instant settlement alerts for counter transfers and POS sales',
  'Dedicated sub-accounts for branches, cashiers, or online stores',
  'Export-ready daily transaction logs and fee summaries (mock demo)',
]

const SAMPLE_SETTLEMENTS = [
  { label: 'POS Terminal #01', count: '34 tx', amount: '₦412,500' },
  { label: 'Instant Transfers', count: '19 tx', amount: '₦285,000' },
  { label: 'QR Counter Pay', count: '11 tx', amount: '₦94,200' },
]

export function BusinessBanner() {
  return (
    <section id="business" className="bg-[#F5F2FF] py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-6"
        >
          <p className="text-sm font-semibold uppercase tracking-wider text-[#6324F5]">
            PayPulse Business
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#111827] sm:text-4xl">
            Built for shops, freelancers, and growing teams.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
            Give customers fast ways to pay via transfer, QR, or card terminal while keeping every
            inflow organized in one clean merchant dashboard view.
          </p>

          <ul className="mt-6 space-y-3">
            {BUSINESS_PERKS.map((perk) => (
              <li key={perk} className="flex items-start gap-3 text-sm text-[#374151]">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#6324F5]" />
                <span>{perk}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#savings"
              className="inline-flex items-center gap-2 rounded-2xl bg-[#6324F5] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(99,36,245,0.5)] transition hover:-translate-y-0.5 hover:bg-[#5119D4]"
            >
              Try Savings Estimator
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <span className="text-xs font-medium text-[#6B7280]">
              Sample merchant metrics shown
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="lg:col-span-6"
        >
          <div className="rounded-3xl border border-[#E2D9FF] bg-white p-6 shadow-[0_24px_60px_-24px_rgba(99,36,245,0.2)] sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F3F4F6] pb-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#6324F5] text-white">
                  <Store className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-[#111827]">Kola &amp; Co. Mini Mart</p>
                  <p className="text-xs text-[#6B7280]">Illustrative Merchant Account</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-semibold text-[#059669]">
                <BarChart3 className="h-3.5 w-3.5" />
                +14.2% vs yesterday
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-medium text-[#6B7280]">Today&apos;s Total Sales</p>
                <p className="tabular-nums mt-1 font-display text-2xl font-extrabold text-[#111827] sm:text-3xl">
                  ₦791,700
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#6B7280]">Pending Settlement</p>
                <p className="tabular-nums mt-1 font-display text-2xl font-extrabold text-[#6324F5] sm:text-3xl">
                  ₦0.00
                </p>
                <p className="text-[11px] text-[#059669]">All settled (mock)</p>
              </div>
            </div>

            <div className="mt-6 divide-y divide-[#F3F4F6] rounded-2xl bg-[#FAF8FF] px-4">
              {SAMPLE_SETTLEMENTS.map((item) => (
                <div key={item.label} className="flex items-center justify-between py-3.5">
                  <div className="flex items-center gap-2.5">
                    <CreditCard className="h-4 w-4 text-[#6324F5]" />
                    <span className="text-sm font-medium text-[#111827]">{item.label}</span>
                  </div>
                  <div className="text-right">
                    <span className="tabular-nums text-sm font-bold text-[#111827]">
                      {item.amount}
                    </span>
                    <span className="ml-2 text-xs text-[#6B7280]">{item.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
