import { useState } from 'react'
import cities from '../assets/data/no2-cities.json'
import './CityPicker.css'

const percent = (value) => {
  const rounded = Math.round(value * 100)
  return `${rounded < 0 ? '−' : '+'}${Math.abs(rounded)}%`
}

function read({ low, high }) {
  if (high < 0) return { tone: 'down', label: 'clear drop', text: 'Even the cautious end of the range is a fall.' }
  if (low > 0) return { tone: 'up', label: 'clear rise', text: 'NO₂ went up here, against the national trend.' }
  return { tone: 'unsure', label: 'can’t tell', text: 'The range includes zero, so it may be no change at all.' }
}

// Chart geometry: -100% to +100%
const W = 480
const H = 104
const MID = 52
const x = (value) => 16 + ((value + 1) / 2) * (W - 32)

export default function CityPicker() {
  const [name, setName] = useState('Jaipur')
  const city = cities.find((c) => c.name === name)
  const result = read(city)

  return (
    <div className={`city city--${result.tone}`}>
      <div className="city__bar">
        <h4 className="mono-label">Pick your city</h4>
        <span className="mono-label city__tag">2020 lockdown</span>
      </div>

      <div className="city__body">
        <fieldset className="city__list">
          <legend>What did lockdown do to NO₂, the traffic pollutant?</legend>
          {cities.map((c) => (
            <label key={c.name}>
              <input type="radio" name="no2-city" value={c.name} checked={c.name === name} onChange={() => setName(c.name)} />
              <span>{c.name}</span>
            </label>
          ))}
        </fieldset>

        <div className="city__result" aria-live="polite">
          <p className="city__number">{percent(city.effect)}</p>
          <p className="city__verdict">
            <strong>{city.name}: {result.label}</strong>
            {result.text}
          </p>
        </div>

        <svg
          className="city__chart"
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={`${city.name}: corrected estimate ${percent(city.effect)}, 95% range ${percent(city.low)} to ${percent(city.high)}. Simple 2020 versus 2019 comparison ${percent(city.simple)}.`}
        >
          <line className="city__axis" x1={x(-1)} x2={x(1)} y1={MID} y2={MID} />
          <line className="city__zero" x1={x(0)} x2={x(0)} y1="22" y2="80" />
          <text x={x(0)} y="14" textAnchor="middle">no change</text>
          <text x={x(-1)} y="98">−100%</text>
          <text x={x(1)} y="98" textAnchor="end">+100%</text>

          {cities.map((c) => (
            <circle key={c.name} className="city__other" cx={x(c.effect)} cy={MID} r="4" />
          ))}

          <rect
            className="city__range"
            x="0"
            y={MID - 7}
            width="1"
            height="14"
            style={{ transform: `translateX(${x(city.low)}px) scaleX(${x(city.high) - x(city.low)})` }}
          />
          <circle className="city__simple" cx="0" cy={MID} r="7" style={{ transform: `translateX(${x(city.simple)}px)` }} />
          <circle className="city__dot" cx="0" cy={MID} r="9" style={{ transform: `translateX(${x(city.effect)}px)` }} />
        </svg>

        <ul className="city__key">
          <li><i className="city__key-dot" aria-hidden="true" /> Corrected: <b>{percent(city.effect)}</b></li>
          <li><i className="city__key-simple" aria-hidden="true" /> Simple 2020 vs 2019: <b>{percent(city.simple)}</b></li>
          <li><i className="city__key-range" aria-hidden="true" /> 95% range: <b>{percent(city.low)} to {percent(city.high)}</b></li>
        </ul>

        <p className="city__note">“Corrected” removes the gap between 2019 and 2020 that was there before lockdown.</p>
      </div>
    </div>
  )
}
