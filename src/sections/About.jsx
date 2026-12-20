import { useRef } from 'react'
import importanceFigure from '../assets/figures/credit-importance.png'
import diwaliFigure from '../assets/figures/aqi-diwali-profiles.png'
import Skills from './Skills.jsx'
import './About.css'

function Polaroid({ src, alt, caption, takeaway, side, width, height }) {
  const dialog = useRef(null)

  return (
    <figure className={`polaroid polaroid--${side}`}>
      <span className="tape tape--left" aria-hidden="true" />
      <span className="tape tape--right" aria-hidden="true" />
      <button type="button" className="polaroid__open" aria-label={`Enlarge the chart: ${caption}`} onClick={() => dialog.current.showModal()}>
        <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
      </button>
      <figcaption className="hand">{caption}</figcaption>

      <dialog
        className="chart"
        ref={dialog}
        aria-label={caption}
        onClick={(event) => event.target === dialog.current && dialog.current.close()}
      >
        <div className="chart__page">
          <div className="chart__scroll">
            <img src={src} alt={alt} width={width} height={height} loading="lazy" />
          </div>
          <div className="chart__foot">
            <p>{takeaway}</p>
            <button type="button" className="mono-label" onClick={() => dialog.current.close()}>Close</button>
          </div>
        </div>
      </dialog>
    </figure>
  )
}

export default function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <p className="hand about__margin">about me!</p>

      <div className="about__grid">
        <Polaroid
          side="left"
          src={importanceFigure}
          width={1432}
          height={575}
          alt="Bar chart of the features that most drive the credit default model, led by recent payment status"
          caption="what drives default?"
          takeaway="From the Credit Risk Scorer. Whether someone paid last month tells the model more than anything else, including how much they owe."
        />

        <div className="about__body">
          <h2 className="about__title" id="about-title">what’s up</h2>
          <p className="hand about__text">
            I’m a data scientist who gets a little too excited about turning raw data into a clear answer.
            <span className="about__spark" aria-hidden="true"> ✦ </span>
            I care about the boring-but-important parts: honest baselines, leakage checks, and probabilities you can <u>trust</u>.
          </p>
          <p className="about__plain">
            BTech CSE graduate (2026) with two data science internships behind me, at Cognifyz and Upflairs. Available to join immediately. Every project below ships with tests, CI and a write-up of its limits.
          </p>
        </div>

        <Polaroid
          side="right"
          src={diwaliFigure}
          width={1626}
          height={756}
          alt="Daily PM2.5 from 7 days before to 7 days after Diwali, relative to a two-sided local baseline, for North and South Indian cities"
          caption="diwali, day by day"
          takeaway="From the India Air Quality study. In North India the smoke peaks the day after Diwali, at about 1.5 times the surrounding level."
        />
      </div>

      <Skills />
    </section>
  )
}
