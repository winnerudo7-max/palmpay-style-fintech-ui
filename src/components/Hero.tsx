import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDownLeft,
  ArrowUpRight,
  Check,
  Eye,
  EyeOff,
  PhoneCall,
  Plus,
  ReceiptText,
  Send,
  Sparkles,
  Wifi,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { formatNGN } from '../utils/format'
import { StoreButtons } from './Logo'

interface HeroProps {
  onSelectStore: (store: 'App Store' | 'Google Play') => void
}

type ActionKey = 'send' | 'airtime' | 'data' | 'bills'

interface Transaction {
  id: string
  title: string
  category: string
  time: string
  amount: number
  type: 'credit' | 'debit'
  cashback?: number
}

const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    title: 'Transfer from Chidi O.',
    category: 'Bank Transfer',
    time: 'Today, 09:14 AM',
    amount: 45000,
    type: 'credit',
  },
  {
    id: 'tx-2',
    title: 'MTN Data Bundle (10GB)',
    category: 'Data & Airtime',
    time: 'Yesterday, 06:42 PM',
    amount: 3500,
    type: 'debit',
    cashback: 140,
  },
  {
    id: 'tx-3',
    title: 'IKEDC Prepaid Token',
    category: 'Electricity Bill',
    time: 'Dec 26, 02:18 PM',
    amount: 12000,
    type: 'debit',
    cashback: 240,
  },
]

const QUICK_ACTION_PRESETS: Record<
  ActionKey,
  {
    label: string
    buttonLabel: string
    amount: number
    cashback: number
    txTitle: string
    txCategory: string
    subtitle: string
  }
> = {
  send: {
    label: 'Send',
    buttonLabel: 'Send ₦10,000 (Demo)',
    amount: 10000,
    cashback: 0,
    txTitle: 'Transfer to Tunde A.',
    txCategory: 'Instant Transfer • ₦0 Fee',
    subtitle: 'Demo Bank • 0123 •••• 89',
  },
  airtime: {
    label: 'Airtime',
    buttonLabel: 'Buy ₦1,000 Airtime',
    amount: 1000,
    cashback: 60,
    txTitle: 'Airtel Airtime Top-up',
    txCategory: 'Airtime • 6% Cashback',
    subtitle: '0802 ••• 4419 (Sample)',
  },
  data: {
    label: 'Data',
    buttonLabel: 'Buy 5GB Data (₦2,000)',
    amount: 2000,
    cashback: 100,
    txTitle: 'MTN 5GB Weekly Plan',
    txCategory: 'Data • 5% Cashback',
    subtitle: '0803 ••• 8821 (Sample)',
  },
  bills: {
    label: 'Bills',
    buttonLabel: 'Pay ₦5,000 Cable TV',
    amount: 5000,
    cashback: 150,
    txTitle: 'DStv Compact Renewal',
    txCategory: 'Cable TV • ₦0 Fee',
    subtitle: 'IUC 7029 •••• 41 (Sample)',
  },
}

const ACTION_BUTTONS: { key: ActionKey; label: string; icon: typeof Send }[] = [
  { key: 'send', label: 'Send', icon: Send },
  { key: 'airtime', label: 'Airtime', icon: PhoneCall },
  { key: 'data', label: 'Data', icon: Wifi },
  { key: 'bills', label: 'Bills', icon: ReceiptText },
]

export function Hero({ onSelectStore }: HeroProps) {
  const [balance, setBalance] = useState(248650)
  const [cashback, setCashback] = useState(4120.5)
  const [showBalance, setShowBalance] = useState(true)
  const [activeAction, setActiveAction] = useState<ActionKey | null>(null)
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS)
  const [toast, setToast] = useState<string | null>(null)

  const triggerToast = (message: string) => {
    setToast(message)
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev))
    }, 2800)
  }

  const handleTopUp = () => {
    const amount = 25000
    setBalance((prev) => prev + amount)
    setTransactions((prev) => [
      {
        id: `tx-${Date.now()}`,
        title: 'Demo Wallet Top-up',
        category: 'Simulated Credit',
        time: 'Just now',
        amount,
        type: 'credit',
      },
      ...prev.slice(0, 2),
    ])
    triggerToast(`+${formatNGN(amount)} added to mock wallet`)
  }

  const handleExecuteAction = (key: ActionKey) => {
    const preset = QUICK_ACTION_PRESETS[key]
    if (balance < preset.amount) {
      triggerToast('Low mock balance — tap Add Money first')
      return
    }
    setBalance((prev) => prev - preset.amount)
    if (preset.cashback > 0) {
      setCashback((prev) => prev + preset.cashback)
    }
    setTransactions((prev) => [
      {
        id: `tx-${Date.now()}`,
        title: preset.txTitle,
        category: preset.txCategory,
        time: 'Just now',
        amount: preset.amount,
        type: 'debit',
        cashback: preset.cashback || undefined,
      },
      ...prev.slice(0, 2),
    ])
    setActiveAction(null)
    triggerToast(
      preset.cashback > 0
        ? `Mock paid! +${formatNGN(preset.cashback)} cashback earned`
        : 'Mock transfer completed (₦0 fee)'
    )
  }

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#F5F2FF] via-[#FAF8FF] to-white pb-20 pt-10 lg:pb-28 lg:pt-16"
    >
      {/* Subtle atmospheric radial glow (no harsh grid lines) */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#7B3FF2]/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#6324F5]/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left copy column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 xl:col-span-6"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#6324F5]">
            Everyday Digital Wallet • Portfolio Demo
          </p>

          <h1 className="text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#111827] sm:text-5xl lg:text-[3.5rem]">
            Fast transfers, daily cashback, effortless bills.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4B5563] sm:text-lg">
            Send money in seconds, settle airtime, data, electricity, and cable TV without hidden
            fees, and watch mock savings grow—all inside one crisp, intuitive interface inspired by
            modern Nigerian fintech.
          </p>

          <div className="mt-8">
            <StoreButtons onSelectStore={onSelectStore} />
            <p className="mt-3 text-xs text-[#6B7280]">
              Interactive showcase using mock NGN (₦) data only. Not affiliated with PalmPay.
            </p>
          </div>

          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-5 border-t border-[#E8E1FF] pt-7">
            <div>
              <dt className="text-xs font-medium text-[#6B7280]">Transfer Fee</dt>
              <dd className="tabular-nums mt-1 font-display text-2xl font-extrabold text-[#111827]">
                ₦0
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[#6B7280]">Demo Cashback</dt>
              <dd className="tabular-nums mt-1 font-display text-2xl font-extrabold text-[#6324F5]">
                Up to 6%
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[#6B7280]">Illustrative APY</dt>
              <dd className="tabular-nums mt-1 font-display text-2xl font-extrabold text-[#111827]">
                15% p.a.
              </dd>
            </div>
          </dl>
        </motion.div>

        {/* Right interactive phone wallet column */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex justify-center lg:col-span-6 lg:justify-end"
        >
          {/* Floating subtle cashback notification */}
          <AnimatePresence>
            {toast && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                role="status"
                aria-live="polite"
                className="absolute -top-4 z-30 flex items-center gap-2 rounded-full bg-[#111827] px-4 py-2 text-xs font-semibold text-white shadow-xl"
              >
                <Check className="h-3.5 w-3.5 text-[#34D399]" />
                {toast}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Realistic mobile device bezel */}
          <div className="relative w-full max-w-[360px] rounded-[40px] border-[8px] border-[#111827] bg-white shadow-[0_36px_90px_-24px_rgba(99,36,245,0.28)]">
            {/* Notch */}
            <div
              className="mx-auto mt-2.5 h-5 w-24 rounded-full bg-[#111827]"
              aria-hidden="true"
            />

            <div className="px-4 pb-5 pt-3">
              {/* Top greeting row */}
              <div className="mb-3.5 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EDE7FF] font-display text-sm font-bold text-[#6324F5]">
                    AO
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#111827]">Hi, Amaka</p>
                    <p className="text-[11px] text-[#6B7280]">Sample Wallet • Demo</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-1 text-[11px] font-semibold text-[#059669]">
                  <Sparkles className="h-3 w-3" />
                  {formatNGN(cashback, true)}
                </span>
              </div>

              {/* Balance card */}
              <div className="rounded-3xl bg-gradient-to-br from-[#6324F5] to-[#7B3FF2] p-4.5 text-white shadow-[0_14px_28px_-10px_rgba(99,36,245,0.55)]">
                <div className="flex items-center justify-between text-xs text-white/80">
                  <span>Available Balance</span>
                  <button
                    type="button"
                    id="toggle-wallet-balance"
                    onClick={() => setShowBalance((prev) => !prev)}
                    aria-label={showBalance ? 'Hide balance' : 'Show balance'}
                    className="inline-flex items-center gap-1 rounded-lg px-1.5 py-0.5 transition hover:bg-white/15 cursor-pointer"
                  >
                    {showBalance ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    <span>{showBalance ? 'Hide' : 'Show'}</span>
                  </button>
                </div>

                <div className="tabular-nums mt-1.5 font-display text-[1.85rem] font-extrabold tracking-tight">
                  {showBalance ? formatNGN(balance, true) : '₦ •••,•••.••'}
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium text-white/75">
                    Tap any action below to test
                  </span>
                  <button
                    type="button"
                    id="wallet-add-money"
                    onClick={handleTopUp}
                    className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#6324F5] shadow-sm transition hover:bg-[#F5F2FF] active:scale-95 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add ₦25k
                  </button>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="mt-4 grid grid-cols-4 gap-2">
                {ACTION_BUTTONS.map(({ key, label, icon: Icon }) => {
                  const isActive = activeAction === key
                  return (
                    <button
                      key={key}
                      type="button"
                      id={`wallet-action-${key}`}
                      onClick={() => setActiveAction(isActive ? null : key)}
                      className={`flex flex-col items-center gap-1.5 rounded-2xl py-2.5 text-xs font-semibold transition cursor-pointer ${
                        isActive
                          ? 'bg-[#6324F5] text-white shadow-sm'
                          : 'bg-[#F5F2FF] text-[#111827] hover:bg-[#EDE7FF] hover:text-[#6324F5]'
                      }`}
                    >
                      <Icon className={`h-4 w-4 ${isActive ? 'text-white' : 'text-[#6324F5]'}`} />
                      <span>{label}</span>
                    </button>
                  )
                })}
              </div>

              {/* Inline action confirmation sheet */}
              <AnimatePresence mode="wait">
                {activeAction && (
                  <motion.div
                    key={activeAction}
                    initial={{ opacity: 0, height: 0, marginTop: 0 }}
                    animate={{ opacity: 1, height: 'auto', marginTop: 12 }}
                    exit={{ opacity: 0, height: 0, marginTop: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="rounded-2xl border border-[#DCD1FF] bg-[#FAF8FF] p-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-xs font-bold text-[#111827]">
                            {QUICK_ACTION_PRESETS[activeAction].txTitle}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#6B7280]">
                            {QUICK_ACTION_PRESETS[activeAction].subtitle}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setActiveAction(null)}
                          aria-label="Dismiss quick action"
                          className="rounded-lg p-1 text-[#6B7280] hover:bg-white cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        id={`wallet-confirm-${activeAction}`}
                        onClick={() => handleExecuteAction(activeAction)}
                        className="mt-2.5 w-full rounded-xl bg-[#6324F5] py-2 text-xs font-semibold text-white transition hover:bg-[#5119D4] active:scale-[0.99] cursor-pointer"
                      >
                        {QUICK_ACTION_PRESETS[activeAction].buttonLabel}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Recent transactions list */}
              <div className="mt-5">
                <div className="mb-2.5 flex items-center justify-between">
                  <h2 className="font-sans text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                    Recent Activity
                  </h2>
                  <span className="text-[11px] font-medium text-[#6324F5]">Sample Ledger</span>
                </div>

                <ul className="phone-scroll max-h-[210px] space-y-2 overflow-y-auto pr-0.5">
                  <AnimatePresence initial={false}>
                    {transactions.map((tx) => (
                      <motion.li
                        key={tx.id}
                        layout
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="flex items-center justify-between gap-2.5 rounded-2xl bg-[#F9FAFB] px-3 py-2.5"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                              tx.type === 'credit'
                                ? 'bg-[#ECFDF5] text-[#059669]'
                                : 'bg-[#EDE7FF] text-[#6324F5]'
                            }`}
                          >
                            {tx.type === 'credit' ? (
                              <ArrowDownLeft className="h-4 w-4" />
                            ) : (
                              <ArrowUpRight className="h-4 w-4" />
                            )}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-[#111827]">
                              {tx.title}
                            </p>
                            <p className="truncate text-[10px] text-[#6B7280]">
                              {tx.category} • {tx.time}
                            </p>
                          </div>
                        </div>
                        <div className="shrink-0 text-right">
                          <p
                            className={`tabular-nums text-xs font-bold ${
                              tx.type === 'credit' ? 'text-[#059669]' : 'text-[#111827]'
                            }`}
                          >
                            {tx.type === 'credit' ? '+' : '-'}
                            {formatNGN(tx.amount)}
                          </p>
                          {tx.cashback && (
                            <p className="tabular-nums text-[10px] font-medium text-[#6324F5]">
                              +{formatNGN(tx.cashback)} CB
                            </p>
                          )}
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
