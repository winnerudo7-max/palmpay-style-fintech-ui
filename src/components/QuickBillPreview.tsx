import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, PhoneCall, ReceiptText, Sparkles, Tv, Wifi, Zap } from 'lucide-react'
import { useState } from 'react'
import { formatNGN } from '../utils/format'

type BillTab = 'airtime' | 'data' | 'electricity' | 'cable'

interface BillConfig {
  label: string
  icon: typeof PhoneCall
  providers: string[]
  inputLabel: string
  inputPlaceholder: string
  defaultInput: string
  cashbackRate: number
  presets: { label: string; amount: number }[]
}

const BILL_CONFIGS: Record<BillTab, BillConfig> = {
  airtime: {
    label: 'Airtime',
    icon: PhoneCall,
    providers: ['MTN', 'Airtel', 'Glo', '9mobile'],
    inputLabel: 'Sample Phone Number',
    inputPlaceholder: '0803 000 0000',
    defaultInput: '0803 123 4567',
    cashbackRate: 0.06,
    presets: [
      { label: '₦500', amount: 500 },
      { label: '₦1,000', amount: 1000 },
      { label: '₦2,000', amount: 2000 },
      { label: '₦5,000', amount: 5000 },
    ],
  },
  data: {
    label: 'Data',
    icon: Wifi,
    providers: ['MTN', 'Airtel', 'Glo', '9mobile'],
    inputLabel: 'Sample Phone Number',
    inputPlaceholder: '0802 000 0000',
    defaultInput: '0802 987 6543',
    cashbackRate: 0.05,
    presets: [
      { label: '2.5GB • ₦1,000', amount: 1000 },
      { label: '5GB • ₦2,000', amount: 2000 },
      { label: '10GB • ₦3,500', amount: 3500 },
      { label: '25GB • ₦8,000', amount: 8000 },
    ],
  },
  electricity: {
    label: 'Electricity',
    icon: Zap,
    providers: ['IKEDC', 'EKEDC', 'IBEDC', 'AEDC'],
    inputLabel: 'Mock Meter Number',
    inputPlaceholder: '4500 0000 000',
    defaultInput: '4502 8891 304',
    cashbackRate: 0.02,
    presets: [
      { label: '₦5,000', amount: 5000 },
      { label: '₦10,000', amount: 10000 },
      { label: '₦20,000', amount: 20000 },
      { label: '₦50,000', amount: 50000 },
    ],
  },
  cable: {
    label: 'Cable TV',
    icon: Tv,
    providers: ['DStv', 'GOtv', 'StarTimes', 'Showmax'],
    inputLabel: 'Mock Smartcard / IUC',
    inputPlaceholder: '7020 0000 00',
    defaultInput: '7029 4412 80',
    cashbackRate: 0.03,
    presets: [
      { label: 'Compact • ₦5,000', amount: 5000 },
      { label: 'Family • ₦9,500', amount: 9500 },
      { label: 'Max • ₦15,500', amount: 15500 },
      { label: 'Premium • ₦29,500', amount: 29500 },
    ],
  },
}

const TAB_KEYS: BillTab[] = ['airtime', 'data', 'electricity', 'cable']

export function QuickBillPreview() {
  const [activeTab, setActiveTab] = useState<BillTab>('airtime')
  const [providerIdx, setProviderIdx] = useState(0)
  const [presetIdx, setPresetIdx] = useState(1)
  const [accountRef, setAccountRef] = useState(BILL_CONFIGS.airtime.defaultInput)
  const [simulatedReceipt, setSimulatedReceipt] = useState<string | null>(null)

  const config = BILL_CONFIGS[activeTab]
  const selectedProvider = config.providers[providerIdx] ?? config.providers[0]
  const selectedPreset = config.presets[presetIdx] ?? config.presets[0]
  const estimatedCashback = Math.round(selectedPreset.amount * config.cashbackRate)

  const handleTabChange = (tab: BillTab) => {
    setActiveTab(tab)
    setProviderIdx(0)
    setPresetIdx(1)
    setAccountRef(BILL_CONFIGS[tab].defaultInput)
    setSimulatedReceipt(null)
  }

  const handleSimulate = () => {
    const mockRef = `PP-DEMO-${Math.floor(100000 + Math.random() * 899999)}`
    setSimulatedReceipt(mockRef)
  }

  return (
    <section id="bills" className="bg-[#F5F2FF] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold uppercase tracking-wider text-[#6324F5]">
            Zero-Fee Bill Preview
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#111827] sm:text-4xl">
            Pay airtime, data, power &amp; TV in one preview.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
            Switch tabs to preview transparent fee-free bill summaries and instant mock cashback
            before confirming. Do not enter real meter or phone credentials.
          </p>
        </motion.div>

        {/* Tab switcher */}
        <div
          className="mt-10 inline-flex flex-wrap gap-2 rounded-2xl border border-[#E2D9FF] bg-white p-1.5 shadow-sm"
          role="tablist"
          aria-label="Bill payment categories"
        >
          {TAB_KEYS.map((key) => {
            const TabIcon = BILL_CONFIGS[key].icon
            const isActive = activeTab === key
            return (
              <button
                key={key}
                type="button"
                role="tab"
                id={`bill-tab-${key}`}
                aria-selected={isActive}
                onClick={() => handleTabChange(key)}
                className={`relative inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition cursor-pointer ${
                  isActive ? 'text-white' : 'text-[#4B5563] hover:bg-[#F5F2FF] hover:text-[#6324F5]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeBillTab"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-[#6324F5] shadow-sm"
                  />
                )}
                <TabIcon className="relative z-10 h-4 w-4" />
                <span className="relative z-10">{BILL_CONFIGS[key].label}</span>
              </button>
            )
          })}
        </div>

        {/* Main interactive panel */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Left selector card */}
          <div className="rounded-3xl border border-[#E2D9FF] bg-white p-6 shadow-[0_12px_36px_-18px_rgba(99,36,245,0.14)] sm:p-8 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="space-y-6"
              >
                {/* Provider selection */}
                <div>
                  <span className="block text-sm font-semibold text-[#111827]">
                    Choose Provider (Mock)
                  </span>
                  <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {config.providers.map((provider, idx) => (
                      <button
                        key={provider}
                        type="button"
                        onClick={() => {
                          setProviderIdx(idx)
                          setSimulatedReceipt(null)
                        }}
                        className={`rounded-2xl border px-3 py-3 text-sm font-semibold transition cursor-pointer ${
                          providerIdx === idx
                            ? 'border-[#6324F5] bg-[#F5F2FF] text-[#6324F5]'
                            : 'border-[#E5E7EB] bg-white text-[#374151] hover:border-[#DCD1FF]'
                        }`}
                      >
                        {provider}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Preset amount / bundle */}
                <div>
                  <span className="block text-sm font-semibold text-[#111827]">
                    Select Package or Amount
                  </span>
                  <div className="mt-3 grid grid-cols-2 gap-2.5">
                    {config.presets.map((preset, idx) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          setPresetIdx(idx)
                          setSimulatedReceipt(null)
                        }}
                        className={`tabular-nums rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition cursor-pointer ${
                          presetIdx === idx
                            ? 'border-[#6324F5] bg-[#6324F5] text-white shadow-sm'
                            : 'border-[#E5E7EB] bg-[#F9FAFB] text-[#111827] hover:border-[#DCD1FF] hover:bg-[#F5F2FF]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sample identifier input */}
                <div>
                  <label
                    htmlFor="bill-account-ref"
                    className="block text-sm font-semibold text-[#111827]"
                  >
                    {config.inputLabel}
                  </label>
                  <input
                    id="bill-account-ref"
                    type="text"
                    value={accountRef}
                    onChange={(e) => {
                      setAccountRef(e.target.value)
                      setSimulatedReceipt(null)
                    }}
                    placeholder={config.inputPlaceholder}
                    className="mt-2 w-full rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3 text-sm font-medium text-[#111827] outline-none transition focus:border-[#6324F5] focus:bg-white focus:ring-3 focus:ring-[#6324F5]/15"
                  />
                  <p className="mt-1.5 text-xs text-[#6B7280]">
                    Mock preview field only — nothing is transmitted or stored.
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right fee-free summary card */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#E2D9FF] bg-white p-6 shadow-[0_12px_36px_-18px_rgba(99,36,245,0.14)] sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-[#F3F4F6] pb-4">
                <span className="inline-flex items-center gap-2 text-sm font-bold text-[#111827]">
                  <ReceiptText className="h-4 w-4 text-[#6324F5]" />
                  Fee-Free Summary
                </span>
                <span className="rounded-full bg-[#ECFDF5] px-2.5 py-1 text-xs font-semibold text-[#059669]">
                  ₦0 Fee
                </span>
              </div>

              <dl className="mt-5 space-y-3.5 text-sm">
                <div className="flex justify-between gap-2">
                  <dt className="text-[#6B7280]">Service</dt>
                  <dd className="font-semibold text-[#111827]">
                    {selectedProvider} {config.label}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#6B7280]">Recipient (Mock)</dt>
                  <dd className="truncate font-medium text-[#111827]">
                    {accountRef.trim() || config.defaultInput}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#6B7280]">Bundle / Amount</dt>
                  <dd className="tabular-nums font-semibold text-[#111827]">
                    {formatNGN(selectedPreset.amount)}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#6B7280]">Convenience Fee</dt>
                  <dd className="tabular-nums font-semibold text-[#059669]">₦0.00</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="inline-flex items-center gap-1 text-[#6B7280]">
                    <Sparkles className="h-3.5 w-3.5 text-[#6324F5]" />
                    Instant Cashback ({Math.round(config.cashbackRate * 100)}%)
                  </dt>
                  <dd className="tabular-nums font-semibold text-[#6324F5]">
                    +{formatNGN(estimatedCashback)}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 flex items-center justify-between border-t border-[#F3F4F6] pt-4">
                <span className="text-sm font-semibold text-[#111827]">Net Demo Cost</span>
                <span className="tabular-nums font-display text-2xl font-extrabold text-[#111827]">
                  {formatNGN(selectedPreset.amount - estimatedCashback)}
                </span>
              </div>
            </div>

            <div className="mt-6">
              {simulatedReceipt ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5] p-4"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]" />
                    <div className="text-xs leading-relaxed text-[#065F46]">
                      <p className="font-bold">Mock payment preview complete</p>
                      <p className="mt-0.5">
                        Ref: <span className="font-mono font-semibold">{simulatedReceipt}</span>
                      </p>
                      <p className="mt-1">No real money was charged or transferred.</p>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <button
                  type="button"
                  id="simulate-bill-payment"
                  onClick={handleSimulate}
                  className="w-full rounded-2xl bg-[#6324F5] py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(99,36,245,0.5)] transition hover:-translate-y-0.5 hover:bg-[#5119D4] active:translate-y-0 cursor-pointer"
                >
                  Simulate Fee-Free Preview
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
