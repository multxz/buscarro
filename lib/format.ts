export function formatPrice(price: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}

export function formatMileage(mileage: number): string {
  return new Intl.NumberFormat('pt-BR').format(mileage) + ' km'
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(date))
}

export function formatRelativeDate(date: string): string {
  const now = new Date()
  const past = new Date(date)
  const diffInMs = now.getTime() - past.getTime()
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24))
  
  if (diffInDays === 0) return 'Hoje'
  if (diffInDays === 1) return 'Ontem'
  if (diffInDays < 7) return `${diffInDays} dias atrás`
  if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} semanas atrás`
  if (diffInDays < 365) return `${Math.floor(diffInDays / 30)} meses atrás`
  return `${Math.floor(diffInDays / 365)} anos atrás`
}

export function getYearRange(): number[] {
  const currentYear = new Date().getFullYear()
  const years: number[] = []
  for (let year = currentYear + 1; year >= 1990; year--) {
    years.push(year)
  }
  return years
}

export function generatePriceRanges(): { min: number; max: number; label: string }[] {
  return [
    { min: 0, max: 30000, label: 'Até R$ 30 mil' },
    { min: 30000, max: 50000, label: 'R$ 30 mil - R$ 50 mil' },
    { min: 50000, max: 80000, label: 'R$ 50 mil - R$ 80 mil' },
    { min: 80000, max: 120000, label: 'R$ 80 mil - R$ 120 mil' },
    { min: 120000, max: 200000, label: 'R$ 120 mil - R$ 200 mil' },
    { min: 200000, max: 999999999, label: 'Acima de R$ 200 mil' },
  ]
}
