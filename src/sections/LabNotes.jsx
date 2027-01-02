import { useEffect, useRef } from 'react'
import { labNotes } from '../labNotes.js'
import { ArrowUpRight } from '../icons.jsx'
import CopyButton from './CopyButton.jsx'
import './LabNotes.css'

function Step({ step }) {
  return (
    <li className={step.risk ? 'notes__step notes__step--risk' : 'notes__step'}>
      <h4>
        {step.title}
        {step.risk && (
          <svg viewBox="0 0 200 50" preserveAspectRatio="none" aria-hidden="true">
            <path pathLength="1" d="M34 9 C 80 -1, 168 1, 190 19 C 206 37, 150 48, 92 47 C 38 47, 2 38, 6 22 C 10 9, 60 3, 118 5" />
          </svg>
        )}
      </h4>
      {step.risk ? (
        <>
          <p className="hand notes__risk">{step.risk}</p>
          <p><strong>How I handled it:</strong> {step.fix}</p>
        </>
      ) : (
        <p>{step.detail}</p>
      )}
    </li>
  )
}

export default function LabNotes({ project, next, onNext, onClose }) {
  const dialog = useRef(null)
  const notes = labNotes[project.id]

  useEffect(() => {
    const element = dialog.current
    element.showModal()
    // Closing it, rather than just removing it, puts the focus back where it was
    return () => element.close()
  }, [])

  // A click that lands on the dialog itself is a click on the backdrop
  const closeOnBackdrop = (event) => {
    if (event.target === dialog.current) dialog.current.close()
  }

  return (
    <dialog className="notes" ref={dialog} aria-labelledby="notes-title" onClose={() => dialog.current && !dialog.current.open && onClose()} onClick={closeOnBackdrop}>
      <div className="notes__page">
        <header className="notes__head">
          <div>
            <p className="mono-label">Lab notes</p>
            <h2 id="notes-title">{project.title}</h2>
          </div>
          <div className="notes__tools">
            <CopyButton
              text={`${window.location.origin}/#notes-${project.id}`}
              label="Copy link"
              className="notes__close mono-label"
            />
            <button type="button" className="notes__close mono-label" onClick={() => dialog.current.close()}>Close</button>
          </div>
        </header>

        <section>
          <h3 className="hand">the question</h3>
          <p className="notes__question">{notes.question}</p>
        </section>

        <section>
          <h3 className="hand">how it works</h3>
          <ol className="notes__steps">
            {notes.steps.map((step) => <Step key={step.title} step={step} />)}
          </ol>
        </section>

        <section className="notes__twist">
          <h3 className="hand">the twist</h3>
          <p>{notes.twist}</p>
        </section>

        <section>
          <h3 className="hand">what it can’t do</h3>
          <ul className="notes__limits">
            {notes.limits.map((limit) => <li key={limit}>{limit}</li>)}
          </ul>
        </section>

        <footer className="notes__foot">
          <a className="mono-label notes__code" href={project.code ?? project.demo} target="_blank" rel="noreferrer">
            {project.code ? 'View code' : project.demoLabel} <ArrowUpRight />
          </a>
          <button type="button" className="mono-label notes__next" onClick={() => onNext(next)}>
            Next: {next.title} →
          </button>
        </footer>
      </div>
    </dialog>
  )
}
