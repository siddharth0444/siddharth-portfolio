// Small seeded generator, so every visitor gets the same first sample
export function randomFrom(seed) {
  let state = seed * 0x9e3779b9
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Ordinary least squares on points with x and y from 0 to 1.
// Returns the line's height at x = 0 and x = 1, and R².
export function fit(points) {
  const mean = (key) => points.reduce((sum, p) => sum + p[key], 0) / points.length
  const [mx, my] = [mean('x'), mean('y')]
  let [sxx, sxy, syy] = [0, 0, 0]
  for (const { x, y } of points) {
    sxx += (x - mx) ** 2
    sxy += (x - mx) * (y - my)
    syy += (y - my) ** 2
  }
  const slope = sxy / sxx
  return { start: my - slope * mx, end: my + slope * (1 - mx), r2: sxy ** 2 / (sxx * syy) }
}
