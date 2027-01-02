import { useEffect, useRef, useState } from 'react'
import { wantsMotion, whenSeen } from '../motion.js'
import './RequestTrip.css'

// One real kind of request, and every hand it passes through in Deckhand
const stops = [
  {
    title: 'You press send',
    who: 'React Native',
    says: '“move my PDFs”',
    color: 'yellow',
    icon: <><rect x="12" y="3" width="24" height="42" rx="5" /><path d="M21 8h6M17 27h14M17 33h9" /></>,
  },
  {
    title: 'The server checks you',
    who: 'Node.js · WebSockets',
    says: 'paired phone ✓',
    color: 'mint',
    icon: <><rect x="5" y="8" width="38" height="13" rx="2" /><rect x="5" y="27" width="38" height="13" rx="2" /><path d="M12 14.5h1M12 33.5h1M23 14.5h13M23 33.5h13" /></>,
  },
  {
    title: 'The AI picks a tool',
    who: 'Claude API',
    says: 'move_file()',
    color: 'pink',
    icon: <><path d="M10 13 24 24 10 35M24 24l14-13M24 24h15M24 24l14 13" /><circle cx="9" cy="12" r="4" /><circle cx="9" cy="36" r="4" /><circle cx="24" cy="24" r="5" /><circle cx="39" cy="10" r="4" /><circle cx="40" cy="24" r="4" /><circle cx="39" cy="38" r="4" /></>,
  },
  {
    title: 'You approve it',
    who: 'Human in the loop',
    says: 'Approve ✓',
    color: 'blue',
    icon: <path d="M17 44c-5-4-9-10-12-15-1-3 3-5 5-3l6 6V9c0-4 6-4 6 0v13c0-4 6-4 6 0v2c0-3 6-3 6 1v2c0-3 6-3 6 1v7c0 5-3 9-5 11" />,
  },
  {
    title: 'The job gets done',
    who: 'Inside one folder',
    says: '2 files moved ✓',
    color: 'green',
    icon: <><path d="M5 14h14l4 5h20v22H5z" /><path d="m16 30 6 6 11-12" /></>,
  },
]

const STEP = 780 // the whole trip stays under five seconds
const LAST = stops.length - 1

export default function RequestTrip() {
  const [step, setStep] = useState(LAST) // complete until it plays, so nothing is missing without motion
  const [playing, setPlaying] = useState(false)
  const section = useRef(null)

  function play() {
    setStep(-1)
    setPlaying(true)
  }

  useEffect(() => {
    if (!wantsMotion()) return undefined
    return whenSeen(section.current, play, 0.45)
  }, [])

  useEffect(() => {
    if (!playing) return undefined
    const timer = setTimeout(() => (step < LAST ? setStep(step + 1) : setPlaying(false)), STEP)
    return () => clearTimeout(timer)
  }, [playing, step])

  return (
    <section className="trip" ref={section} aria-labelledby="trip-title">
      <div className="trip__head">
        <h2 className="trip__title" id="trip-title">One message, end to end</h2>
        <p>What happens when you text my AI agent, Deckhand.</p>
      </div>

      <div className={`trip__track ${playing ? 'is-playing' : ''} ${step >= 0 ? 'is-moving' : ''}`} style={{ '--step': Math.max(step, 0), '--last': LAST }}>
        <span className="trip__rail" aria-hidden="true" />
        <span className="trip__packet" aria-hidden="true"><i key={step} /></span>
        <ol>
          {stops.map((stop, i) => (
            <li
              key={stop.title}
              className={`${i <= step ? 'is-reached' : ''} ${playing && i === step ? 'is-here' : ''}`}
              style={{ '--color': `var(--${stop.color})` }}
            >
              <span className="trip__icon" aria-hidden="true">
                <svg viewBox="0 0 48 48">{stop.icon}</svg>
              </span>
              <div>
                <h3>{stop.title}</h3>
                <p className="trip__who">{stop.who}</p>
                <p className="trip__says">{stop.says}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <button type="button" className="hand trip__again" disabled={playing} onClick={play}>send it again ↻</button>
    </section>
  )
}
