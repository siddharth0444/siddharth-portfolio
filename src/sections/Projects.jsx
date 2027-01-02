import { useEffect, useState } from 'react'
import { moreBuilds, projects } from '../data.js'
import { ArrowUpRight } from '../icons.jsx'
import { scrollToCard } from '../scrollToCard.js'
import BankGame from './BankGame.jsx'
import CheckoutDemo from './CheckoutDemo.jsx'
import CityPicker from './CityPicker.jsx'
import DeckhandReplay from './DeckhandReplay.jsx'
import LabNotes from './LabNotes.jsx'
import TicketDemo from './TicketDemo.jsx'
import './Projects.css'

const demos = { bank: BankGame, checkout: CheckoutDemo, city: CityPicker, deckhand: DeckhandReplay, tickets: TicketDemo }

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
          {project.code && (
            <a href={project.code} target="_blank" rel="noreferrer" className="mono-label">
              View code <ArrowUpRight />
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" className="mono-label">
              {project.demoLabel ?? 'Live demo'} <ArrowUpRight />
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
  const [openProject, setOpenProject] = useState(null)

  useEffect(() => {
    const sync = () => setOpenProject(projectFromHash())
    sync() // the pre-rendered page can't know the address, so check it here
    window.addEventListener('popstate', sync) // Back, Forward and edited addresses
    return () => window.removeEventListener('popstate', sync)
  }, [])

  function openNotes(project) {
    // Its own history entry, so the Back button closes the notes instead of leaving the site
    window.history.pushState({ notes: true }, '', NOTES_PREFIX + project.id)
    setOpenProject(project)
  }

  // Replaces the address, so one press of Back still closes the notes
  function switchNotes(project) {
    window.history.replaceState(window.history.state, '', NOTES_PREFIX + project.id)
    setOpenProject(project)
  }

  function closeNotes() {
    if (window.location.hash.startsWith(NOTES_PREFIX)) {
      if (window.history.state?.notes) window.history.back()
      else window.history.replaceState(null, '', '#projects') // came straight to the notes from a link
    }
    setOpenProject(null)
  }

  return (
    <section className="projects" id="projects" aria-labelledby="projects-title">
      <div className="projects__head">
        <p className="hand projects__margin">things i built</p>
        <h2 className="projects__title" id="projects-title">
          Selected work <span className="sticker" style={{ background: 'var(--pink)' }}>try the demos</span>
        </h2>
      </div>

      <div className="projects__stack">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} onOpenNotes={() => openNotes(project)} />
        ))}
      </div>

      <div className="more">
        <h3 className="hand more__title">smaller builds</h3>
        <ul className="more__list">
          {moreBuilds.map((build) => (
            <li key={build.title}>
              <h4>{build.title}</h4>
              <p>{build.text}</p>
              <a className="mono-label" href={build.code} target="_blank" rel="noreferrer" aria-label={`View code for ${build.title}`}>
                View code <ArrowUpRight />
              </a>
            </li>
          ))}
        </ul>
      </div>

      {openProject && (
        <LabNotes
          key={openProject.id}
          project={openProject}
          next={projects[(projects.indexOf(openProject) + 1) % projects.length]}
          onNext={switchNotes}
          onClose={closeNotes}
        />
      )}
    </section>
  )
}
