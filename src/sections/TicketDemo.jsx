import { useState } from 'react'
import model from '../assets/data/supportiq-model.json'
import { triage } from '../lib/triage.js'
import './TicketDemo.css'

const samples = [
  { label: 'Double charge', text: 'Charged twice for my order, need refund asap' },
  { label: 'New email', text: 'How do I update the email on my account?' },
  { label: 'App crash', text: 'App crashes every time I open checkout' },
  { label: 'Sarcasm', text: 'Great, another broken update. Love it.' },
]

const quote = (words) => words.map((word) => `“${word}”`).join(', ')

function Result({ text }) {
  const result = triage(model, text)

  return (
    <dl className="triage__result" aria-live="polite">
      <div>
        <dt>Intent</dt>
        <dd>
          <b>{result.category}</b> {Math.round(result.confidence * 100)}% sure
          <span>
            {result.recognised ? `Read from ${quote(result.clues)}` : 'It knows none of these words, so this is a guess'}
          </span>
        </dd>
      </div>
      <div>
        <dt>Mood</dt>
        <dd>
          <b>{result.sentiment}</b>
          <span>{result.moodWords.length > 0 ? `Saw ${quote(result.moodWords)}` : 'No mood words on its list'}</span>
        </dd>
      </div>
      <div>
        <dt>Priority</dt>
        <dd>
          <b className={`triage__${result.priority}`}>{result.priority}</b>
          <span>
            {result.urgentWords.length > 0
              ? `Saw ${quote(result.urgentWords)}`
              : result.priority === 'medium' ? 'Not urgent, but the mood is negative' : 'No urgent words on its list'}
          </span>
        </dd>
      </div>
    </dl>
  )
}

export default function TicketDemo() {
  const [text, setText] = useState(samples[0].text)

  return (
    <div className="triage">
      <div className="triage__bar">
        <h4 className="mono-label">Try a ticket</h4>
        <span className="mono-label triage__tag">the real model, in your browser</span>
      </div>

      <div className="triage__body">
        <label className="triage__label" htmlFor="triage-text">Write to support, or pick one:</label>
        <div className="triage__samples">
          {samples.map((sample) => (
            <button key={sample.label} type="button" aria-pressed={sample.text === text} onClick={() => setText(sample.text)}>
              {sample.label}
            </button>
          ))}
        </div>
        <textarea id="triage-text" rows={2} maxLength={200} value={text} onChange={(event) => setText(event.target.value)} />

        {text.trim() ? <Result text={text} /> : <p className="triage__empty hand">Type a ticket to see how it gets sorted.</p>}

        <p className="triage__rule">It learned from made-up tickets, so it’s easy to fool. What you type stays on this page.</p>
      </div>
    </div>
  )
}
