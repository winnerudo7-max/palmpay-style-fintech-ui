import { motion } from 'framer-motion'
import { Fingerprint, Headphones, Lock, ShieldCheck } from 'lucide-react'

const SECURITY_PILLARS = [
  {
    title: 'End-to-End Encryption',
    badge: 'TLS & AES Standard (Demo)',
    description:
      'Designed around modern transport and storage encryption patterns to protect payment metadata in transit and at rest.',
    icon: Lock,
  },
  {
    title: 'PIN & Biometric Protection',
    badge: 'Multi-Layer Access',
    description:
      'Support concepts for Face ID, fingerprint unlock, and a separate transaction PIN before authorizing transfers or card actions.',
    icon: Fingerprint,
  },
  {
    title: 'Proactive Alert Monitoring',
    badge: 'Real-Time Signals',
    description:
      'Instant device sign-in notices, configurable spending limits, and one-tap card freeze options help users stay in full control.',
    icon: ShieldCheck,
  },
  {
    title: '24/7 In-App Support',
    badge: 'Always-On Help',
    description:
      'Clear dispute guides, self-service receipt tracking, and round-the-clock support channel placeholders for everyday peace of mind.',
    icon: Headphones,
  },
]

export function SecuritySection() {
  return (
    <section id="security" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-wider text-[#6324F5]">
            Security &amp; Trust
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#111827] sm:text-4xl">
            Designed with clarity and layered protection in mind.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
            Generic security architecture highlights used for demonstration purposes—no real
            regulatory license or third-party certification is claimed.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SECURITY_PILLARS.map((item, idx) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="flex flex-col rounded-3xl border border-[#ECE8F8] bg-[#FAF8FF] p-6 transition hover:border-[#DCD1FF] hover:bg-white hover:shadow-[0_14px_32px_-16px_rgba(99,36,245,0.16)]"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#6324F5] text-white shadow-[0_8px_20px_-6px_rgba(99,36,245,0.45)]">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="mt-5 text-xs font-semibold text-[#6324F5]">{item.badge}</span>
                <h3 className="mt-1 text-lg font-bold text-[#111827]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">{item.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Clean dark charcoal callout ribbon (high contrast, white text, subtle purple button) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#111827] p-7 text-white sm:flex-row sm:items-center sm:p-9"
        >
          <div className="max-w-2xl">
            <h3 className="text-xl font-bold sm:text-2xl">Safe Demo Guarantee</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              PayPulse is strictly a frontend portfolio showcase. It never connects to a real bank
              API, never sends form inputs to a server, and never asks for live PINs, BVN, OTPs, or
              card details.
            </p>
          </div>
          <a
            href="#faq"
            className="shrink-0 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-[#111827] transition hover:bg-[#F5F2FF] hover:text-[#6324F5]"
          >
            Read Demo FAQ
          </a>
        </motion.div>
      </div>
    </section>
  )
}
