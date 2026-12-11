import { useEffect, useState } from 'react'
import { projects } from '../data.js'
import { ArrowUpRight } from '../icons.jsx'
import { scrollToCard } from '../scrollToCard.js'
import BankGame from './BankGame.jsx'
import CityPicker from './CityPicker.jsx'
import DeckhandReplay from './DeckhandReplay.jsx'
import LabNotes from './LabNotes.jsx'
import './Projects.css'

// Labels are what the trained SupportIQ model returns for these tickets
function TicketPreview() {
  const tickets = [
    { text: 'Charged twice for my order, need refund asap', intent: 'Billing', mood: 'Negative', urgent: true },
    { text: 'How do I update the email on my account?', intent: 'Account', mood: 'Neutral' },
    { text: 'The app crashes when I open checkout, fix asap', intent: 'Technical', mood: 'Neutral', urgent: true },
  ]

  return (
    <div className="tickets" role="img" aria-label="Three tickets labelled by SupportIQ with intent, sentiment and an urgent flag">
      <div className="tickets__bar">
        <span className="mono-label">supportiq / triage</span>
        <span className="mono-label tickets__tag">real output</span>
      </div>
      {tickets.map((ticket) => (
        <div className="tickets__row" key={ticket.text}>
          <p>{ticket.text}</p>
          <div className="tickets__labels">
            <span>{ticket.intent}</span>
            <span>{ticket.mood}</span>
            {ticket.urgent && <span className="tickets__urgent">Urgent</span>}
          </div>
        </div>
      ))}
    </div>
  )
}

const demos = { bank: BankGame, city: CityPicker, deckhand: DeckhandReplay, tickets: TicketPreview }

// Tabbing with the keyboard can land on a control hidden under a later card
function uncoverFocus(event) {
  const card = event.currentTarget
  const next = card.nextElementSibling
  if (!next || getComputedStyle(card).position !== 'sticky' || !event.target.matches(':focus-visible')) return

  if (event.target.getBoundingClientRect().bottom > next.getBoundingClientRect().top) scrollToCard(card, 'instant')
}

function ProjectCard({ project, index, onOpenNotes }) {
  const number = String(index + 1).padStart(2, '0')
  const Demo = demos[project.visual]

  return (
    <article className={`project project--${project.theme}`} style={{ '--i': index }} aria-labelledby={`${project.id}-title`} onFocus={uncoverFocus}>
      <button
        type="button"
        className="project__tab mono-label"
        aria-label={`Project ${number}: go to ${project.title}`}
        onClick={(event) => scrollToCard(event.currentTarget.parentElement, 'auto')}
      >
        ✦ Project {number}
      </button>

      <div className="project__copy">
        <p className="mono-label project__status">
          <i aria-hidden="true" /> {project.status}
        </p>
        <h3 className="project__title" id={`${project.id}-title`}>{project.title}</h3>
        <p className="project__tagline">{project.tagline}</p>

        <ul className="project__metrics" aria-label="Key results">
          {project.metrics.map((metric) => (
            <li key={metric}>{metric}</li>
          ))}
        </ul>

        {project.note && <p className="project__note">{project.note}</p>}

        <p className="project__stack">{project.stack.join(' · ')}</p>

        <div className="project__links">
          <button type="button" className="project__notes mono-label" aria-label={`Lab notes for ${project.title}`} onClick={onOpenNotes}>
            Lab notes
          </button>
          <a href={project.code} target="_blank" rel="noreferrer" className="mono-label">
            View code <ArrowUpRight />
          </a>
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" className="mono-label">
              Live demo <ArrowUpRight />
            </a>
          )}
        </div>
      </div>

      <div className="project__visual">
        <span className="tape tape--left" aria-hidden="true" />
        <span className="tape tape--right" aria-hidden="true" />
        <Demo />
      </div>
    </article>
  )
}

// Lab notes have their own address, e.g. /#notes-credit-risk, so they can be shared
const NOTES_PREFIX = '#notes-'
const projectFromHash = () => projects.find((p) => window.location.hash === NOTES_PREFIX + p.id) ?? null

export default function Projects() {
  const [openProject, setOpenProject] = useState(projectFromHash)

  useEffect(() => {
    const sync = () => setOpenProject(projectFromHash())
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  function openNotes(project) {
    window.history.replaceState(null, '', NOTES_PREFIX + project.id)
    setOpenProject(project)
  }

  function closeNotes() {
    if (window.location.hash.startsWith(NOTES_PREFIX)) window.history.replaceState(null, '', '#projects')
    setOpenProject(null)
  }

  return (
    <section className="projects" id="projects" aria-labelledby="projects-title">
      <div className="projects__head">
        <p className="hand projects__margin">things i built</p>
        <h2 className="projects__title" id="projects-title">
          Selected work <span className="sticker" style={{ background: 'var(--pink)', color: '#fff' }}>real data</span>
        </h2>
      </div>

      <div className="projects__stack">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} onOpenNotes={() => openNotes(project)} />
        ))}
      </div>

      {openProject && <LabNotes key={openProject.id} project={openProject} onClose={closeNotes} />}
    </section>
  )
}
