export function formatNGN(amount: number, showDecimals = false): string {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  }).format(amount)
}

export function formatCompactNGN(amount: number): string {
  if (amount >= 1_000_000) {
    const val = amount / 1_000_000
    return `₦${val % 1 === 0 ? val.toFixed(0) : val.toFixed(2)}M`
  }
  if (amount >= 1_000) {
    const val = amount / 1_000
    return `₦${val % 1 === 0 ? val.toFixed(0) : val.toFixed(1)}k`
  }
  return formatNGN(amount)
}
