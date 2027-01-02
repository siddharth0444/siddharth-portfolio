import { useRef, useState } from 'react'
import { links } from '../data.js'
import { papers, pickTool, showCall } from '../lib/askPage.js'
import { floodFrom } from '../motion.js'
import { scrollToCard } from '../scrollToCard.js'
import './AskPage.css'

const examples = ['make the page pink', 'show me the AI agent', 'email Siddharth']

const tools = {
  set_paper: ({ color }, box) => floodFrom(box, () => document.documentElement.style.setProperty('--paper', papers[color])),
  open_project: ({ id }) => scrollToCard(document.getElementById(`${id}-title`).closest('.project')),
  go_to: ({ section }) => document.getElementById(section).scrollIntoView(),
  write_email: () => window.location.assign(`mailto:${links.email}`),
}

export default function AskPage() {
  const box = useRef(null)
  const [text, setText] = useState('')
  const [call, setCall] = useState(null)
  const [state, setState] = useState('idle') // idle, done, asking, denied or unknown

  function run(next) {
    setState('done')
    tools[next.tool](next.args, box.current)
  }

  function ask(request) {
    if (!request.trim()) return
    const next = pickTool(request)
    setText(request)
    setCall(next)
    if (!next) setState('unknown')
    else if (next.asksFirst) setState('asking')
    else run(next)
  }

  return (
    <div className="ask" ref={box}>
      <form className="ask__form" onSubmit={(event) => { event.preventDefault(); ask(text) }}>
        <label className="ask__prompt" htmlFor="ask-text">
          <span aria-hidden="true">&gt;</span>
          <span className="visually-hidden">Tell this page what to do</span>
        </label>
        <input
          id="ask-text"
          type="text"
          value={text}
          maxLength={80}
          autoComplete="off"
          enterKeyHint="go"
          placeholder="try: make it blue"
          onChange={(event) => setText(event.target.value)}
        />
        <button type="submit" className="ask__run mono-label">Run</button>
      </form>

      <div className="ask__examples">
        {examples.map((example) => (
          <button key={example} type="button" className="hand" onClick={() => ask(example)}>{example}</button>
        ))}
      </div>

      <div className="ask__log" role="status">
        {state === 'idle' && <span className="ask__hint">A tiny agent: simple word rules pick a tool, and the tool changes the page.</span>}
        {state === 'unknown' && <span className="ask__hint">No tool for that, so I did nothing. Try one of the three above.</span>}
        {call && <code>{showCall(call)}</code>}
        {state === 'done' && <b className="ask__done">✓ done</b>}
        {state === 'denied' && <b className="ask__denied">✗ left alone</b>}
        {state === 'asking' && (
          <span className="ask__approve">
            This one leaves the page:
            <button type="button" className="mono-label ask__yes" onClick={() => run(call)}>Approve</button>
            <button type="button" className="mono-label" onClick={() => setState('denied')}>Deny</button>
          </span>
        )}
      </div>
    </div>
  )
}
