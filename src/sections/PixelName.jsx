import { useEffect, useRef } from 'react'
import { along, cellsFrom, clamp, pairUp, push, spring } from '../lib/pixels.js'
import { wantsMotion } from '../motion.js'

const INK = '#1d1b19'
const BLUE = '#2f54eb'
const RED = '#e2552d'
const PINK = '#ff5c93'

// The font has no ×, so it gets its own pixels
const TIMES = ['X...X', '.X.X.', '..X..', '.X.X.', 'X...X']

const APPEAR = 450
const HOLD = 1000 // when the squares leave the first word
const FLIGHT = 850
const SPREAD = 350 // the last square leaves this much later
const LANDED = HOLD + FLIGHT + SPREAD

// Draws text off screen, one letter at a time, and returns its squares in hero coordinates
function readPixels(letters, { width, height, font, size }) {
  const page = document.createElement('canvas')
  page.width = width
  page.height = height
  const pen = page.getContext('2d', { willReadFrequently: true })
  pen.font = font
  for (const { text, x, y } of letters) pen.fillText(text, x, y)
  const { data } = pen.getImageData(0, 0, width, height)
  return cellsFrom((x, y) => data[(y * width + x) * 4 + 3] > 128, width, height, size)
}

// Measures the real heading and plans both words: WEB×AI first, then the name on top of the real letters
function plan(hero, name) {
  const origin = hero.getBoundingClientRect()
  const style = getComputedStyle(name)
  const fontSize = parseFloat(style.fontSize)
  const size = Math.max(2, fontSize * 0.044)
  const font = `${style.fontWeight} ${fontSize}px ${style.fontFamily}`
  const sheet = { width: Math.round(origin.width), height: Math.round(origin.height), font, size }

  const pen = document.createElement('canvas').getContext('2d')
  pen.font = font
  const ascent = pen.measureText('S').fontBoundingBoxAscent

  const letters = [...name.textContent].map((letter, i) => {
    const range = document.createRange()
    range.setStart(name.firstChild, i)
    range.setEnd(name.firstChild, i + 1)
    const box = range.getBoundingClientRect()
    return { text: letter.toUpperCase(), x: box.left - origin.left, y: box.top - origin.top + ascent }
  })

  const baseline = letters[0].y
  const box = name.getBoundingClientRect()
  const widthOf = (text) => pen.measureText(text).width
  const gap = fontSize * 0.14
  const cross = fontSize * 0.44
  const left = box.left - origin.left + (box.width - widthOf('WEB') - widthOf('AI') - cross - gap * 2) / 2
  const crossX = left + widthOf('WEB') + gap
  const aiX = crossX + cross + gap

  const paint = (cells, color) => cells.map((cell) => ({ ...cell, color }))
  const first = [
    ...paint(readPixels([{ text: 'WEB', x: left, y: baseline }], sheet), BLUE),
    ...paint(readPixels([{ text: 'AI', x: aiX, y: baseline }], sheet), PINK),
    ...TIMES.flatMap((row, y) => [...row].flatMap((mark, x) => {
      if (mark !== 'X') return []
      const step = cross / 5
      const at = { x: crossX + (x + 0.5) * step, y: baseline - fontSize * 0.53 + (y + 0.5) * step }
      return [-0.25, 0.25].flatMap((dx) => [-0.25, 0.25].map((dy) => ({ x: at.x + dx * step, y: at.y + dy * step, color: RED })))
    })),
  ]

  const squares = pairUp(first, readPixels(letters, sheet)).map((pair, i) => {
    const turn = (i * 2.399963) % (Math.PI * 2) // the golden angle spreads the curves evenly
    return {
      ...pair,
      wait: ((i * 0.618034) % 1) * SPREAD,
      bendX: Math.cos(turn) * fontSize * 1.1,
      bendY: Math.sin(turn) * fontSize * (Math.sin(turn) < 0 ? 0.6 : 1.7), // less room above, under the menu
      ox: 0, oy: 0, vx: 0, vy: 0,
    }
  })
  return { ...sheet, squares, middle: sheet.width / 2 }
}

export default function PixelName() {
  const canvas = useRef(null)

  useEffect(() => {
    const root = document.documentElement
    if (!wantsMotion()) return undefined

    const hero = canvas.current.closest('.hero')
    const name = hero.querySelector('.hero__first')
    const pen = canvas.current.getContext('2d')
    let stage = null
    let frame = 0
    let mode = 'rest' // rest: the real heading shows. intro and play: the squares stand in for it.
    let stopped = false

    function prepare() {
      stage = plan(hero, name)
      const sharp = Math.min(window.devicePixelRatio || 1, 2)
      canvas.current.width = stage.width * sharp
      canvas.current.height = stage.height * sharp
      pen.setTransform(sharp, 0, 0, sharp, 0, 0)
    }

    function rest() {
      cancelAnimationFrame(frame)
      mode = 'rest'
      name.classList.remove('is-pixels')
      canvas.current.classList.remove('is-on')
      root.classList.add('intro-done')
    }

    function show() {
      name.classList.add('is-pixels')
      canvas.current.classList.add('is-on')
    }

    function square(x, y, color, scale = 1) {
      const side = (stage.size + 0.7) * scale // a little overlap hides the seams
      pen.fillStyle = color
      pen.fillRect(x - side / 2, y - side / 2, side, side)
    }

    function intro(start, now) {
      const time = now - start
      pen.clearRect(0, 0, stage.width, stage.height)

      const nodes = []
      stage.squares.forEach((p, i) => {
        const t = clamp((time - HOLD - p.wait) / FLIGHT)
        const { x, y } = along(p, t, p.bendX, p.bendY)
        const appear = clamp((time - (Math.abs(p.from.x - stage.middle) / stage.middle) * 260) / (APPEAR - 260))
        square(x, y, t > 0.8 ? INK : p.from.color ?? INK, appear)
        if (i % 19 === 0 && t > 0 && t < 1) nodes.push({ x, y, t })
      })

      // In flight, some squares link up into a small network
      pen.lineWidth = stage.size * 0.22
      pen.strokeStyle = INK
      nodes.forEach((a, i) => {
        for (const b of nodes.slice(i + 1, i + 4)) {
          pen.globalAlpha = Math.sin(Math.PI * Math.min(a.t, b.t)) * 0.45
          pen.beginPath()
          pen.moveTo(a.x, a.y)
          pen.lineTo(b.x, b.y)
          pen.stroke()
        }
      })
      pen.globalAlpha = 1

      if (time < LANDED) frame = requestAnimationFrame((next) => intro(start, next))
      else rest()
    }

    function play() {
      pen.clearRect(0, 0, stage.width, stage.height)
      let moving = 0
      for (const p of stage.squares) {
        if (!spring(p)) moving += 1
        const far = Math.abs(p.ox) + Math.abs(p.oy)
        square(p.to.x + p.ox, p.to.y + p.oy, far > stage.size * 2 ? p.from.color ?? INK : INK)
      }
      if (moving > 0) frame = requestAnimationFrame(play)
      else rest()
    }

    function disturb(event, radius, force) {
      if (mode === 'intro' || !stage) return
      const origin = hero.getBoundingClientRect()
      const x = event.clientX - origin.left
      const y = event.clientY - origin.top
      for (const p of stage.squares) push(p, x, y, radius, force)
      if (mode === 'rest' && stage.squares.some((p) => p.vx || p.vy)) {
        mode = 'play'
        show()
        frame = requestAnimationFrame(play)
      }
    }

    const onMove = (event) => event.pointerType === 'mouse' && disturb(event, stage?.size * 11, 3.2)
    const onClick = (event) => disturb(event, stage?.size * 60, 30)
    const box = name.closest('.hero__box')

    // Only a change of width moves the name. Phones change height whenever their toolbar hides.
    const resize = new ResizeObserver(() => {
      if (!stage || Math.round(hero.getBoundingClientRect().width) === stage.width) return
      rest()
      prepare()
    })

    document.fonts.load(`700 100px 'Pixelify Sans'`).then(() => {
      if (stopped) return
      prepare()
      resize.observe(hero)
      box.addEventListener('pointermove', onMove)
      box.addEventListener('click', onClick)

      if (root.classList.contains('intro') && !root.classList.contains('intro-done') && window.scrollY < 200) {
        mode = 'intro'
        show()
        frame = requestAnimationFrame((now) => intro(now, now))
      } else rest()
    })

    return () => {
      stopped = true
      cancelAnimationFrame(frame)
      resize.disconnect()
      box.removeEventListener('pointermove', onMove)
      box.removeEventListener('click', onClick)
    }
  }, [])

  return <canvas ref={canvas} className="hero__pixels" aria-hidden="true" />
}
