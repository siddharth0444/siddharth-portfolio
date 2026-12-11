import { experience } from '../data.js'
import { duration } from '../lib/duration.js'
import './Experience.css'

export default function Experience() {
  return (
    <section className="experience" id="experience" aria-labelledby="experience-title">
      <div className="experience__head">
        <p className="hand experience__margin">where i’ve worked</p>
        <h2 className="experience__title" id="experience-title">Experience</h2>
      </div>

      <ol className="timeline">
        {experience.map((job) => (
          <li key={`${job.company}-${job.role}-${job.dates}`} className="job" style={{ '--accent': `var(--${job.color})` }}>
            <span className="job__dot" aria-hidden="true" />
            <div className="job__card">
              <p className="mono-label job__dates">
                {job.dates} <span className="job__length">· {duration(job.dates)}</span>
              </p>
              <h3 className="job__role">{job.role}</h3>
              <p className="job__company">{job.company}</p>
              <p className="job__meta">
                {job.type} <span aria-hidden="true">·</span> {job.place}
              </p>
              {job.summary && <p className="job__summary">{job.summary}</p>}
              {job.points?.length > 0 && (
                <ul className="job__points">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
              {job.skills?.length > 0 && <p className="job__skills">{job.skills.join(' · ')}</p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
