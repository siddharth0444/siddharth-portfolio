import { useState } from 'react'
import { projects, skills } from '../data.js'
import { scrollToCard } from '../scrollToCard.js'
import './Skills.css'

const titles = Object.fromEntries(projects.map((project) => [project.id, project.title]))

function goToProject(id) {
  const card = document.getElementById(`${id}-title`).closest('.project')
  card.querySelector('.project__tab').focus({ preventScroll: true })
  scrollToCard(card, 'auto')
}

export default function Skills() {
  const [selected, setSelected] = useState(skills[0])

  return (
    <div className="skills">
      <p className="hand skills__hint">tap a skill to see where I used it</p>

      <ul className="skills__list" aria-label="Skills and tools">
        {skills.map((skill) => (
          <li key={skill.name}>
            <button
              type="button"
              className="skills__item"
              aria-pressed={skill === selected}
              aria-controls="skill-proof"
              onClick={() => setSelected(skill)}
            >
              <span className="brush" style={{ background: `var(--${skill.color})`, color: skill.dark ? '#fff' : 'var(--ink)' }}>
                {skill.name}
              </span>
              <span className="brush brush--icon" style={{ background: `var(--${skill.color})` }} aria-hidden="true">
                {skill.icon}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="skills__proof" id="skill-proof" aria-live="polite">
        <p className="mono-label">{selected.name}</p>
        <ul>
          {selected.proof.map(({ project, how }) => (
            <li key={project}>
              <button type="button" onClick={() => goToProject(project)}>{titles[project]}</button>
              <span>{how}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="skills__also">Also: SQL, Java and C++.</p>
    </div>
  )
}
