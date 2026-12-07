import { useState } from 'react'
import './HeroFit.css'

const COUNT = 42
const COLORS = ['blue', 'pink', 'green', 'yellow', 'red']

// Small seeded generator, so every visitor gets the same first sample
function randomFrom(seed) {
  let state = seed * 0x9e3779b9
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Noisy points around a random upward trend. All coordinates run from 0 to 1.
function sample(seed) {
  const random = randomFrom(seed)
  const slope = 0.4 + random() * 0.25
  const noise = 0.16 + random() * 0.2

  return Array.from({ length: COUNT }, (_, i) => {
    const x = (i + 0.2 + random() * 0.6) / COUNT
    return {
      x,
      y: 0.5 + slope * (x - 0.5) + noise * (random() + random() - 1),
      // Where the dot starts, as an offset from its final spot
      fromX: (random() - x) * 125,
      fromY: random() * 560 - 300,
      delay: random() * 0.3,
      color: COLORS[i % COLORS.length],
    }
  })
}

// Ordinary least squares
function fit(points) {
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

export default function HeroFit() {
  const [seed, setSeed] = useState(1)
  const points = sample(seed)
  const line = fit(points)

  return (
    <div className="fit">
      {/* A new key restarts the animation */}
      <div className="fit__plot" key={seed} aria-hidden="true">
        <svg className="fit__line" viewBox="0 0 100 100" preserveAspectRatio="none">
          <line x1="0" y1={(1 - line.start) * 100} x2="100" y2={(1 - line.end) * 100} />
        </svg>
        {points.map((p) => (
          <i
            key={p.x}
            style={{
              left: `${p.x * 100}%`,
              top: `${(1 - p.y) * 100}%`,
              background: `var(--${p.color})`,
              animationDelay: `${p.delay}s`,
              '--from-x': `${p.fromX}cqw`,
              '--from-y': `${p.fromY}px`,
            }}
          />
        ))}
      </div>

      <button type="button" className="fit__button" onClick={() => setSeed(seed + 1)}>
        <span className="hand">shuffle the data ↻</span>
        <span className="fit__r2" aria-live="polite">R² {line.r2.toFixed(2)}</span>
      </button>
    </div>
  )
}
