import { useRef } from 'react'
import deckhandShot from '../assets/figures/deckhand-approval.jpg'
import shopShot from '../assets/figures/strange-town-home.jpg'
import Skills from './Skills.jsx'
import './About.css'

function Polaroid({ src, alt, caption, takeaway, side, width, height }) {
  const dialog = useRef(null)

  return (
    <figure className={`polaroid polaroid--${side}`}>
      <span className="tape tape--left" aria-hidden="true" />
      <span className="tape tape--right" aria-hidden="true" />
      <button type="button" className="polaroid__open" aria-label={`Enlarge the picture: ${caption}`} onClick={() => dialog.current.showModal()}>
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
          src={deckhandShot}
          width={1400}
          height={788}
          alt="The Deckhand Mac app, paused with Approve and Deny buttons before it moves a file"
          caption="it asks first"
          takeaway="Deckhand on the Mac. The agent found the files and made a folder, and now it waits for a person before it moves anything."
        />

        <div className="about__body">
          <h2 className="about__title" id="about-title">what’s up</h2>
          <p className="hand about__text">
            I’m a web developer who gets a little too excited about putting AI inside real products.
            <span className="about__spark" aria-hidden="true"> ✦ </span>
            I care about the boring-but-important parts: payments nobody can fake, agents that ask first, and tests you can <u>trust</u>.
          </p>
          <p className="about__plain">
            BTech CSE graduate (2026), open to remote work or relocation, and available to join immediately. Every main project below comes with tests and a write-up of its limits.
          </p>
        </div>

        <Polaroid
          side="right"
          src={shopShot}
          width={1400}
          height={788}
          alt="The Our Strange Town home page, with a large pixel-style title and taped story pictures"
          caption="open for business"
          takeaway="Our Strange Town, the website and shop for my story channel. Real payments go through Razorpay."
        />
      </div>

      <Skills />
    </section>
  )
}
