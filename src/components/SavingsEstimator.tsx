import { motion } from 'framer-motion'
import { Info, PiggyBank, Sparkles, TrendingUp } from 'lucide-react'
import { useMemo, useState } from 'react'
import { formatCompactNGN, formatNGN } from '../utils/format'

type PlanKey = 'flex' | 'lock'

const PLANS: Record<PlanKey, { name: string; rate: number; cashbackRate: number; tag: string }> = {
  flex: {
    name: 'Flex Vault',
    rate: 0.12,
    cashbackRate: 0.01,
    tag: 'Withdraw anytime • 12% p.a.',
  },
  lock: {
    name: 'Target Lock',
    rate: 0.15,
    cashbackRate: 0.015,
    tag: 'Fixed goal • 15% p.a.',
  },
}

const DEPOSIT_PRESETS = [50_000, 250_000, 1_000_000, 2_500_000]

export function SavingsEstimator() {
  const [deposit, setDeposit] = useState(250_000)
  const [months, setMonths] = useState(6)
  const [plan, setPlan] = useState<PlanKey>('lock')

  const { interest, cashbackBonus, total, milestones } = useMemo(() => {
    const active = PLANS[plan]
    const monthlyRate = active.rate / 12
    // Illustrative compound estimate
    const projectedTotal = Math.round(deposit * Math.pow(1 + monthlyRate, months))
    const earnedInterest = projectedTotal - deposit
    const bonus = Math.min(Math.round(deposit * active.cashbackRate), 25_000)
    const grandTotal = projectedTotal + bonus

    const stepCount = Math.min(months, 6)
    const bars = Array.from({ length: stepCount }, (_, i) => {
      const m = Math.round(((i + 1) / stepCount) * months)
      const val = Math.round(deposit * Math.pow(1 + monthlyRate, m)) + Math.round((bonus * m) / months)
      return { month: m, value: val }
    })

    return {
      interest: earnedInterest,
      cashbackBonus: bonus,
      total: grandTotal,
      milestones: bars,
    }
  }, [deposit, months, plan])

  const depositPercent = ((deposit - 10_000) / (5_000_000 - 10_000)) * 100
  const monthsPercent = ((months - 1) / 11) * 100

  return (
    <section id="savings" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold uppercase tracking-wider text-[#6324F5]">
            Interactive Estimator
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#111827] sm:text-4xl">
            Savings &amp; Cashback Estimator
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
            Slide to explore how illustrative savings interest and reward bonuses could add up over
            1 to 12 months. Runs entirely in your browser.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Controls panel */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="rounded-3xl border border-[#ECE8F8] bg-[#FAF8FF] p-6 sm:p-8 lg:col-span-7"
          >
            {/* Plan switcher */}
            <div className="mb-8 flex flex-wrap gap-3" role="group" aria-label="Savings plan">
              {(Object.keys(PLANS) as PlanKey[]).map((key) => {
                const active = plan === key
                return (
                  <button
                    key={key}
                    type="button"
                    id={`savings-plan-${key}`}
                    onClick={() => setPlan(key)}
                    className={`flex-1 rounded-2xl border px-4 py-3 text-left transition cursor-pointer min-w-[180px] ${
                      active
                        ? 'border-[#6324F5] bg-white shadow-[0_8px_24px_-12px_rgba(99,36,245,0.3)]'
                        : 'border-transparent bg-white/60 hover:bg-white'
                    }`}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#111827]">{PLANS[key].name}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                          active ? 'bg-[#6324F5] text-white' : 'bg-[#EDE7FF] text-[#6324F5]'
                        }`}
                      >
                        {Math.round(PLANS[key].rate * 100)}%
                      </span>
                    </span>
                    <span className="mt-1 block text-xs text-[#6B7280]">{PLANS[key].tag}</span>
                  </button>
                )
              })}
            </div>

            {/* Deposit slider */}
            <div>
              <div className="flex items-end justify-between gap-4">
                <label
                  htmlFor="savings-deposit-slider"
                  className="text-sm font-semibold text-[#111827]"
                >
                  Deposit Amount
                </label>
                <span className="tabular-nums font-display text-2xl font-extrabold text-[#6324F5] sm:text-3xl">
                  {formatNGN(deposit)}
                </span>
              </div>

              <div className="mt-4">
                <input
                  id="savings-deposit-slider"
                  type="range"
                  min={10_000}
                  max={5_000_000}
                  step={10_000}
                  value={deposit}
                  onChange={(e) => setDeposit(Number(e.target.value))}
                  className="brand-slider"
                  style={{
                    background: `linear-gradient(to right, #6324F5 0%, #6324F5 ${depositPercent}%, #E5E0F5 ${depositPercent}%, #E5E0F5 100%)`,
                  }}
                />
                <div className="mt-2 flex justify-between text-xs font-medium text-[#6B7280]">
                  <span>₦10,000</span>
                  <span>₦5,000,000</span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {DEPOSIT_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setDeposit(preset)}
                    className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      deposit === preset
                        ? 'bg-[#6324F5] text-white'
                        : 'border border-[#E5E0F5] bg-white text-[#374151] hover:border-[#6324F5] hover:text-[#6324F5]'
                    }`}
                  >
                    {formatCompactNGN(preset)}
                  </button>
                ))}
              </div>
            </div>

            {/* Duration slider */}
            <div className="mt-9 border-t border-[#EAE4FA] pt-7">
              <div className="flex items-end justify-between gap-4">
                <label
                  htmlFor="savings-duration-slider"
                  className="text-sm font-semibold text-[#111827]"
                >
                  Savings Duration
                </label>
                <span className="tabular-nums font-display text-2xl font-extrabold text-[#111827]">
                  {months} {months === 1 ? 'Month' : 'Months'}
                </span>
              </div>

              <div className="mt-4">
                <input
                  id="savings-duration-slider"
                  type="range"
                  min={1}
                  max={12}
                  step={1}
                  value={months}
                  onChange={(e) => setMonths(Number(e.target.value))}
                  className="brand-slider"
                  style={{
                    background: `linear-gradient(to right, #6324F5 0%, #6324F5 ${monthsPercent}%, #E5E0F5 ${monthsPercent}%, #E5E0F5 100%)`,
                  }}
                />
                <div className="mt-2 flex justify-between text-xs font-medium text-[#6B7280]">
                  <span>1 month</span>
                  <span>6 months</span>
                  <span>12 months</span>
                </div>
              </div>
            </div>

            <div className="mt-7 flex items-start gap-2.5 text-xs leading-relaxed text-[#6B7280]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#6324F5]" />
              <span>
                Illustrative returns only using compounded mock rates (cashback bonus capped at
                ₦25,000 for demo). Actual yields on financial products vary and are not guaranteed.
              </span>
            </div>
          </motion.div>

          {/* Results summary card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex flex-col justify-between rounded-3xl bg-gradient-to-br from-[#6324F5] to-[#7B3FF2] p-6 text-white shadow-[0_24px_60px_-20px_rgba(99,36,245,0.45)] sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/80">
                  <PiggyBank className="h-4 w-4" />
                  Estimated Maturity Value
                </span>
                <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold">
                  {months} mo demo
                </span>
              </div>

              <p
                id="savings-total-value"
                className="tabular-nums mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-[2.65rem]"
              >
                {formatNGN(total)}
              </p>

              <div className="mt-6 space-y-3 border-t border-white/15 pt-5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-white/75">Starting Deposit</span>
                  <span className="tabular-nums font-semibold">{formatNGN(deposit)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-white/75">
                    <TrendingUp className="h-4 w-4 text-[#C4B5FD]" />
                    Estimated Interest
                  </span>
                  <span className="tabular-nums font-semibold text-[#BBF7D0]">
                    +{formatNGN(interest)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-white/75">
                    <Sparkles className="h-4 w-4 text-[#C4B5FD]" />
                    Cashback Bonus
                  </span>
                  <span className="tabular-nums font-semibold text-[#BBF7D0]">
                    +{formatNGN(cashbackBonus)}
                  </span>
                </div>
              </div>
            </div>

            {/* Clean growth bar visualization */}
            <div className="mt-8">
              <p className="mb-3 text-xs font-medium text-white/75">Projected Milestone Curve</p>
              <div className="flex h-28 items-end gap-2.5" aria-hidden="true">
                {milestones.map((item) => {
                  const minBase = deposit * 0.85
                  const heightPct = Math.max(
                    22,
                    Math.min(100, ((item.value - minBase) / (total - minBase + 1)) * 100)
                  )
                  return (
                    <div key={item.month} className="flex flex-1 flex-col items-center gap-1.5">
                      <div className="flex h-20 w-full items-end">
                        <div
                          className="w-full rounded-t-xl bg-white/90 transition-all duration-300"
                          style={{ height: `${heightPct}%` }}
                        />
                      </div>
                      <span className="text-[11px] font-medium text-white/80">M{item.month}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
