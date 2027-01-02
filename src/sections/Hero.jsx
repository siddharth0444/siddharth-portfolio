import { useEffect, useState } from 'react'
import { projects } from '../data.js'
import { ArrowUpRight } from '../icons.jsx'
import AskPage from './AskPage.jsx'
import PixelName from './PixelName.jsx'
import './Hero.css'

const testCount = projects.reduce((sum, project) => sum + project.tests, 0)
const liveCount = projects.filter((project) => project.status === 'Live').length

// Counts up once, just after the badges land. Everyone else gets the finished number.
function useCountUp(total) {
  const [count, setCount] = useState(total)

  useEffect(() => {
    if (!document.documentElement.classList.contains('intro')) return undefined
    let frame = 0
    const begin = performance.now() + 2700
    const tick = (now) => {
      const t = Math.min(1, Math.max(0, (now - begin) / 1000))
      setCount(Math.round(total * (1 - (1 - t) ** 3)))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [total])

  return count
}

export default function Hero() {
  const tests = useCountUp(testCount)

  return (
    <section className="hero" id="top" aria-labelledby="hero-name">
      <div className="hero__badge hero__badge--left" aria-hidden="true">
        <strong>{tests}</strong>
        <span>TESTS</span>
      </div>
      <div className="hero__badge hero__badge--right" aria-hidden="true">
        <strong>{liveCount}</strong>
        <span>LIVE APPS</span>
      </div>

      <div className="hero__nameplate">
        <span className="sticker hero__sticker hero__sticker--left" style={{ background: 'var(--mint)' }}>
          Built end to end
        </span>
        <span className="sticker hero__sticker hero__sticker--right" style={{ background: 'var(--yellow)' }}>
          Ships with tests
        </span>

        <p className="hand hero__hello">my name is</p>

        <div className="hero__box">
          <h1 className="hero__name" id="hero-name">
            <span className="hero__first">Siddharth</span>
            <span className="hero__surname"> Rajak</span>
          </h1>
          <svg className="hero__arrow hero__arrow--left" viewBox="0 0 40 30" aria-hidden="true">
            <path d="M2 28 C 14 26, 26 18, 36 4 M28 5 l8 -1 l-1 8" />
          </svg>
          <svg className="hero__arrow hero__arrow--right" viewBox="0 0 40 30" aria-hidden="true">
            <path d="M38 28 C 26 26, 14 18, 4 4 M12 5 l-8 -1 l1 8" />
          </svg>
        </div>

        <div className="hero__notes">
          <span className="note hero__note" style={{ background: 'var(--yellow)' }}>Web × AI Engineer</span>
          <span className="mono-label hero__status">
            <i aria-hidden="true" /> Open to full-stack / AI roles
          </span>
          <span className="note hero__note hero__note--tilt" style={{ background: 'var(--mint)' }}>Jaipur, IN</span>
        </div>
      </div>

      <p className="hero__headline">
        I build web apps with <span className="nowrap">AI<span className="hero__icon hero__icon--target" aria-hidden="true" /></span>{' '}
        <br />
        people can actually <span className="nowrap">use.<span className="hero__icon hero__icon--flower" aria-hidden="true">✿</span></span>
      </p>

      <p className="hero__sub">
        CS graduate (2026). I build the front end, the back end and the AI part, test all three, and say what they can’t do.
      </p>

      <AskPage />

      <div className="hero__actions">
        <a className="button button--dark" href="#projects">
          <span className="button__icon"><ArrowUpRight /></span>
          See the work
        </a>
        <a className="button button--light" href="#contact">Contact me</a>
      </div>

      <PixelName />

      <svg className="hero__curve" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 38 Q 500 -10 1000 30" />
      </svg>
    </section>
  )
}
