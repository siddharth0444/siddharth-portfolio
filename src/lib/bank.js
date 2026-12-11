// One missed defaulter costs as much as five false alarms
export const MISSED_COST = 5

// Average cost per customer if everyone at or above threshold t% is flagged
export function costAt(curve, t) {
  return (MISSED_COST * curve.missed[t] + curve.falseAlarms[t]) / curve.customers
}

// The cheaper of the two ways to run without a model: flag nobody or flag everyone
export function noModelCost(curve) {
  const flagNobody = (MISSED_COST * curve.defaulters) / curve.customers
  const flagEveryone = (curve.customers - curve.defaulters) / curve.customers
  return { flagNobody, flagEveryone, best: Math.min(flagNobody, flagEveryone) }
}
