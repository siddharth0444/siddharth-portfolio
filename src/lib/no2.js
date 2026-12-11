// Signed whole percent with a true minus sign, e.g. −39% or +4%
export function signedPercent(value) {
  const rounded = Math.round(value * 100)
  return `${rounded < 0 ? '−' : '+'}${Math.abs(rounded)}%`
}

// What a city's 95% range lets us say about the lockdown's effect
export function readRange({ low, high }) {
  if (high < 0) return { tone: 'down', label: 'clear drop', text: 'Even the cautious end of the range is a fall.' }
  if (low > 0) return { tone: 'up', label: 'clear rise', text: 'NO₂ went up here, against the national trend.' }
  return { tone: 'unsure', label: 'can’t tell', text: 'The range includes zero, so it may be no change at all.' }
}
