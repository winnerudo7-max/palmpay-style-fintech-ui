import { motion } from 'framer-motion'
import {
  ArrowRight,
  CreditCard,
  Gift,
  PiggyBank,
  Send,
  Smartphone,
  Store,
} from 'lucide-react'

const SERVICES = [
  {
    title: 'Instant Bank Transfers',
    description:
      'Send and receive NGN across supported Nigerian banks in seconds with transparent, fee-free demo transfers and clear receipts.',
    icon: Send,
    href: '#top',
    cta: 'Try in wallet',
    meta: '₦0 transfer fee',
  },
  {
    title: 'Airtime, Data & Utility Bills',
    description:
      'Top up MTN, Airtel, Glo, or 9mobile, renew cable TV bouquets, and preview prepaid electricity tokens all from one place.',
    icon: Smartphone,
    href: '#bills',
    cta: 'Open bill preview',
    meta: 'All major billers',
  },
  {
    title: 'Flexible Savings & Target Goals',
    description:
      'Separate rent, travel, or emergency funds into goal vaults with illustrative interest estimates and zero hidden penalties.',
    icon: PiggyBank,
    href: '#savings',
    cta: 'Estimate returns',
    meta: 'Up to 15% p.a. demo',
  },
  {
    title: 'Cashback & Rewards',
    description:
      'Earn instant mock reward points on every eligible airtime, data, or utility transaction that offset your next everyday bill.',
    icon: Gift,
    href: '#bills',
    cta: 'See rewards',
    meta: 'Up to 6% back',
  },
  {
    title: 'Virtual & Physical Debit Cards',
    description:
      'Enjoy instant freeze controls, custom spending limits, and clean transaction alerts designed for online and contactless payments.',
    icon: CreditCard,
    href: '#security',
    cta: 'View card controls',
    meta: 'Freeze in one tap',
  },
  {
    title: 'Merchant POS & Business Accounts',
    description:
      'Accept card and transfer payments at the counter with clean daily settlement summaries, staff permissions, and cash-flow snapshots.',
    icon: Store,
    href: '#business',
    cta: 'Explore business',
    meta: 'Same-day summary',
  },
]

export function ServicesGrid() {
  return (
    <section id="services" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold uppercase tracking-wider text-[#6324F5]">
            Core Services
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#111827] sm:text-4xl">
            Everything your everyday money needs, simplified.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
            Six streamlined modules built for speed, clarity, and rewarding daily transactions—all
            simulated locally for portfolio demonstration.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group flex h-full flex-col rounded-3xl border border-[#ECE8F8] bg-white p-7 shadow-[0_6px_24px_-12px_rgba(17,24,39,0.06)] transition duration-200 hover:-translate-y-1 hover:border-[#DCD1FF] hover:shadow-[0_18px_40px_-18px_rgba(99,36,245,0.18)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5F2FF] text-[#6324F5] transition group-hover:bg-[#6324F5] group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="rounded-full bg-[#F9FAFB] px-3 py-1 text-xs font-medium text-[#6B7280]">
                    {service.meta}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold text-[#111827]">{service.title}</h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4B5563]">
                  {service.description}
                </p>

                <a
                  href={service.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#6324F5] transition group-hover:gap-2.5"
                >
                  {service.cta}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
