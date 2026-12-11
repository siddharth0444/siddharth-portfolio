const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function monthIndex(text) {
  const [month, year] = text.trim().split(/\s+/)
  const m = MONTHS.indexOf(month.slice(0, 3))
  if (m < 0 || !/^\d{4}$/.test(year)) throw new Error(`Can't read the date "${text}"`)
  return Number(year) * 12 + m
}

// "Aug 2026 – Nov 2026" → "4 mos". Counts both end months, as LinkedIn does.
export function duration(dates) {
  const [from, to] = dates.split(/\s*[–-]\s*/)
  const months = monthIndex(to) - monthIndex(from) + 1
  const years = Math.floor(months / 12)
  const rest = months % 12
  const parts = []
  if (years) parts.push(`${years} yr${years > 1 ? 's' : ''}`)
  if (rest) parts.push(`${rest} mo${rest > 1 ? 's' : ''}`)
  return parts.join(' ')
}
