import { useEffect, useRef, useState } from 'react'
import { wantsMotion, whenSeen } from '../motion.js'
import './DeckhandReplay.css'

// Follows Deckhand's offline demo mode: same request, same wording, one approval per file.
const files = ['invoice-april.pdf', 'invoice-march.pdf']

const macStatus = {
  idle: 'Waiting for a message',
  listing: 'Listing workspace…',
  folder: 'Creating folder Invoices…',
  asking: 'Paused: needs your approval',
  moving: 'Working…',
  done: 'Done',
}

export default function DeckhandReplay() {
  const [phase, setPhase] = useState('idle')
  const [answers, setAnswers] = useState([])
  const actions = useRef(null)
  const thread = useRef(null)
  const stage = useRef(null)

  // Sends the first message by itself, then waits at the approval for the visitor
  useEffect(() => {
    if (!wantsMotion()) return undefined
    return whenSeen(stage.current, () => setPhase((now) => (now === 'idle' ? 'listing' : now)), 0.7)
  }, [])

  useEffect(() => {
    const next = {
      listing: ['folder', 1100],
      folder: ['asking', 1200],
      moving: [answers.length < files.length ? 'asking' : 'done', 900],
    }[phase]
    if (!next) return undefined

    const timer = setTimeout(() => setPhase(next[0]), next[1])
    return () => clearTimeout(timer)
  }, [phase, answers.length])

  // Keep the newest message in view when the thread is taller than the phone
  useEffect(() => {
    thread.current.scrollTop = thread.current.scrollHeight
  }, [phase])

  // Buttons come and go, so keep keyboard focus on the area that holds them
  function go(nextPhase, nextAnswers) {
    actions.current.focus({ preventScroll: true })
    setAnswers(nextAnswers)
    setPhase(nextPhase)
  }

  const answer = (approved) => go('moving', [...answers, approved])
  const started = phase !== 'idle'
  const hasFolder = started && phase !== 'listing'
  const moved = files.filter((_, i) => answers[i])
  const waiting = files.filter((_, i) => !answers[i])

  return (
    <div className="deck">
      <div className="deck__bar">
        <h4 className="mono-label">Try the approval flow</h4>
        <span className="mono-label deck__tag">Replay</span>
      </div>

      <div className="deck__stage" ref={stage}>
        <div className="deck__phone" role="group" aria-label="iPhone">
          <p className="deck__phone-title">Deckhand</p>

          <div className="deck__thread" role="log" ref={thread}>
            {started && <p className="deck__me">move all pdf files into Invoices</p>}
            {started && <p>Let me look for .pdf files first.</p>}
            {hasFolder && <p>Found 2 .pdf files. I’ll put them in Invoices.</p>}
            {answers.map((approved, i) => (
              <p key={files[i]} className={approved ? 'deck__yes' : 'deck__no'}>
                {approved ? `✓ Moved ${files[i]}` : 'Okay, I left that alone.'}
              </p>
            ))}
          </div>

          <div className="deck__actions" ref={actions} tabIndex={-1} role="group" aria-label="Your reply">
            {phase === 'idle' && (
              <>
                <p className="deck__draft">move all pdf files into Invoices</p>
                <button type="button" className="deck__primary" onClick={() => go('listing', [])}>Send</button>
              </>
            )}
            {phase === 'asking' && (
              <div className="deck__approval">
                <p aria-live="polite">
                  <strong>Needs your approval</strong>
                  <span>Move {files[answers.length]} to Invoices</span>
                </p>
                <div>
                  <button type="button" className="deck__primary" onClick={() => answer(true)}>Approve</button>
                  <button type="button" onClick={() => answer(false)}>Deny</button>
                </div>
              </div>
            )}
            {phase === 'done' && (
              <button type="button" onClick={() => go('idle', [])}>Start again</button>
            )}
            {['listing', 'folder', 'moving'].includes(phase) && (
              <span className="deck__dots" aria-hidden="true"><i /><i /><i /></span>
            )}
          </div>
        </div>

        <div className="deck__mac" role="group" aria-label="Mac">
          <div className="deck__mac-bar" aria-hidden="true"><i /><i /><i /></div>
          <p className="deck__mac-title">Your Mac</p>
          <ul className="deck__files">
            {hasFolder && (
              <li className="deck__new">
                📁 Invoices
                {moved.length > 0 && (
                  <ul>
                    {moved.map((file) => <li key={file} className="deck__new">📄 {file}</li>)}
                  </ul>
                )}
              </li>
            )}
            {waiting.map((file) => <li key={file}>📄 {file}</li>)}
            <li>📄 notes.txt</li>
          </ul>
          <p className={`deck__status deck__status--${phase}`}>{macStatus[phase]}</p>
        </div>
      </div>
    </div>
  )
}
