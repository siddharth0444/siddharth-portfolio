import { useState } from 'react'
import { attempts, runChecks } from '../lib/checkout.js'
import './CheckoutDemo.css'

const marks = { pass: '✓', fail: '✗', skipped: '–' }
const spoken = { pass: 'passed', fail: 'failed', skipped: 'not reached' }

export default function CheckoutDemo() {
  const [attempt, setAttempt] = useState(attempts[0])
  const { open, results } = runChecks(attempt.request)

  return (
    <div className="till">
      <div className="till__bar">
        <h4 className="mono-label">Try to cheat the shop</h4>
        <span className="mono-label till__tag">Replay, no real money</span>
      </div>

      <div className="till__body">
        <p className="till__label">You want the files. How will you get them?</p>
        <div className="till__attempts">
          {attempts.map((option) => (
            <button key={option.label} type="button" aria-pressed={option === attempt} onClick={() => setAttempt(option)}>
              {option.label}
            </button>
          ))}
        </div>

        {/* A new key replays the checks from the top */}
        <div className="till__receipt" key={attempt.label} aria-live="polite">
          <ol>
            {results.map((check, i) => (
              <li key={check.id} className={`till__${check.result}`} style={{ '--i': i }}>
                <span aria-hidden="true">{marks[check.result]}</span>
                {check.label}
                <span className="visually-hidden">: {spoken[check.result]}</span>
              </li>
            ))}
          </ol>
          <strong className={open ? 'till__stamp till__stamp--open' : 'till__stamp'}>{open ? 'Files open' : 'Blocked'}</strong>
          <p className="hand till__answer">{attempt.answer}</p>
        </div>

        <p className="till__rule">These are the live server’s checks, in the same order. The first one that fails ends it.</p>
      </div>
    </div>
  )
}
