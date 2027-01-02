// Maths for the pixel name in the hero: letters become squares, and the squares fly and spring back.

// Centres of every grid cell that is inked. isInked(x, y) reads the drawing.
export function cellsFrom(isInked, width, height, size) {
  const cells = []
  for (let y = size / 2; y < height; y += size) {
    for (let x = size / 2; x < width; x += size) {
      if (isInked(Math.floor(x), Math.floor(y))) cells.push({ x, y })
    }
  }
  return cells
}

// Gives every target cell a start cell. Both run left to right, so the squares don't all cross over.
export function pairUp(from, to) {
  if (from.length === 0) return to.map((cell) => ({ from: cell, to: cell }))
  const byColumn = (a, b) => a.x - b.x || a.y - b.y
  const starts = [...from].sort(byColumn)
  return [...to].sort(byColumn).map((cell, i) => ({ from: starts[Math.floor((i * starts.length) / to.length)], to: cell }))
}

export const clamp = (value) => Math.min(1, Math.max(0, value))
export const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2)

// Where a square is at time t (0 to 1): a curved path that starts and ends exactly on its cells
export function along({ from, to }, t, bendX, bendY) {
  const e = ease(clamp(t))
  const arc = Math.sin(Math.PI * e)
  return { x: from.x + (to.x - from.x) * e + bendX * arc, y: from.y + (to.y - from.y) * e + bendY * arc }
}

const STIFF = 0.055
const DRAG = 0.84

// One step of a square on a spring. Returns true once it has stopped back at home.
export function spring(p) {
  p.vx = (p.vx - p.ox * STIFF) * DRAG
  p.vy = (p.vy - p.oy * STIFF) * DRAG
  p.ox += p.vx
  p.oy += p.vy
  const still = Math.abs(p.ox) + Math.abs(p.oy) + Math.abs(p.vx) + Math.abs(p.vy) < 0.25
  if (still) p.ox = p.oy = p.vx = p.vy = 0
  return still
}

// Pushes a square away from a point. Nothing outside the radius moves.
export function push(p, x, y, radius, force) {
  const dx = p.to.x + p.ox - x
  const dy = p.to.y + p.oy - y
  const distance = Math.hypot(dx, dy) || 1
  if (distance >= radius) return
  const strength = (1 - distance / radius) * force
  p.vx += (dx / distance) * strength
  p.vy += (dy / distance) * strength
}
