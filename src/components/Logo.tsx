interface LogoProps {
  variant?: 'light' | 'dark'
  size?: 'sm' | 'md'
}

export function PayPulseLogo({ variant = 'light', size = 'md' }: LogoProps) {
  const iconSize = size === 'sm' ? 'h-8 w-8' : 'h-9 w-9'
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl'
  const textColor = variant === 'dark' ? 'text-white' : 'text-[#111827]'

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        className={iconSize}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="18" fill="#6324F5" />
        <path
          d="M17 34.5H24.2L28.8 22L35.2 42L40.2 31.5H47"
          stroke="white"
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="46.5" cy="18.5" r="4.5" fill="#C4B5FD" />
      </svg>
      <span className={`font-display font-extrabold tracking-tight ${textSize} ${textColor}`}>
        Pay<span className="text-[#6324F5]">Pulse</span>
      </span>
    </span>
  )
}

interface StoreButtonsProps {
  onSelectStore: (store: 'App Store' | 'Google Play') => void
  compact?: boolean
}

export function StoreButtons({ onSelectStore, compact = false }: StoreButtonsProps) {
  const padding = compact ? 'px-4 py-2.5' : 'px-5 py-3'

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={() => onSelectStore('App Store')}
        className={`group inline-flex items-center gap-3 rounded-2xl bg-[#111827] ${padding} text-left text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#1f2937] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6324F5] cursor-pointer`}
      >
        <svg className="h-6 w-6 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3" />
        </svg>
        <span className="leading-tight">
          <span className="block text-[10px] font-medium text-white/70">Download on the</span>
          <span className="block text-sm font-semibold">App Store</span>
        </span>
      </button>

      <button
        type="button"
        onClick={() => onSelectStore('Google Play')}
        className={`group inline-flex items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-white ${padding} text-left text-[#111827] shadow-sm transition hover:-translate-y-0.5 hover:border-[#DCD1FF] hover:bg-[#F5F2FF] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6324F5] cursor-pointer`}
      >
        <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#6324F5" d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.34V3.154c0-.52.23-1 .61-1.34z" />
          <path fill="#9F7AEA" d="M17.167 8.626L13.793 12l3.374 3.374 3.813-2.164a1.39 1.39 0 0 0 0-2.42l-3.813-2.164z" />
          <path fill="#4C1D95" d="M3.61 22.186L13.793 12l3.374 3.374L5.612 21.93a1.75 1.75 0 0 1-2.002.256z" />
          <path fill="#7B3FF2" d="M17.167 8.626L5.612 2.07a1.75 1.75 0 0 0-2.002.256L13.793 12l3.374-3.374z" />
        </svg>
        <span className="leading-tight">
          <span className="block text-[10px] font-medium text-[#6B7280]">Get it on</span>
          <span className="block text-sm font-semibold">Google Play</span>
        </span>
      </button>
    </div>
  )
}
