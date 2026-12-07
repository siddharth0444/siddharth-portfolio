import { skills } from '../data.js'
import './Skills.css'

export default function Skills() {
  return (
    <ul className="skills" aria-label="Skills and tools">
      {skills.map((skill) => (
        <li key={skill.name} className="skills__item">
          <span className="brush" style={{ background: `var(--${skill.color})`, color: skill.dark ? '#fff' : 'var(--ink)' }}>
            {skill.name}
          </span>
          <span className="brush brush--icon" style={{ background: `var(--${skill.color})` }} aria-hidden="true">
            {skill.icon}
          </span>
        </li>
      ))}
    </ul>
  )
}
