import { useState } from 'react'
import curve from '../assets/data/credit-curve.json'
import './BankGame.css'

const MISSED_COST = 5 // one missed defaulter costs as much as five false alarms
const MODEL_PICK = 17 // chosen on training data, before seeing these customers
const START = 50
const MIN = 1
const MAX = 99

const { customers, defaulters, missed, falseAlarms } = curve
const cost = (t) => (MISSED_COST * missed[t] + falseAlarms[t]) / customers
const flagNobody = (MISSED_COST * defaulters) / customers
const flagEveryone = (customers - defaulters) / customers
const noModel = Math.min(flagNobody, flagEveryone)

const percent = (value) => `${Math.round(value * 100)}%`

// Chart geometry
const W = 480
const H = 220
const PAD = { top: 14, right: 14, bottom: 30, left: 14 }
const Y_MIN = 0.45
const Y_MAX = 1.2
const x = (t) => PAD.left + (t / 100) * (W - PAD.left - PAD.right)
const y = (c) => PAD.top + ((Y_MAX - c) / (Y_MAX - Y_MIN)) * (H - PAD.top - PAD.bottom)

function linePath(from, to) {
  const points = []
  for (let t = from; t <= to; t += 1) points.push(`${x(t).toFixed(1)} ${y(cost(t)).toFixed(1)}`)
  return `M${points.join(' L')}`
}

function verdict(pick) {
  if (pick === MODEL_PICK) return 'Same pick as the model. You’re hired.'

  const gap = cost(pick) / cost(MODEL_PICK) - 1
  if (gap < 0) {
    return `You beat the model by ${(-gap * 100).toFixed(1)}%! It chose 17% before seeing these customers. You got to peek.`
  }
  if (gap < 0.03) return 'So close. Your pick costs almost the same as the model’s 17%.'
  return `Your pick costs ${percent(gap)} more than the model’s 17%.`
}

export default function BankGame() {
  const [pick, setPick] = useState(START)
  const [seen, setSeen] = useState([START, START])
  const [revealed, setRevealed] = useState(false)

  const caught = percent(1 - missed[pick] / defaulters)
  const change = Math.round((cost(pick) / noModel - 1) * 100)
  const changeLabel = change === 0 ? 'Same' : `${Math.abs(change)}% ${change < 0 ? 'lower' : 'higher'}`

  function move(event) {
    const next = Number(event.target.value)
    setPick(next)
    setSeen(([low, high]) => [Math.min(low, next), Math.max(high, next)])
  }

  function toggle() {
    if (revealed) {
      setPick(START)
      setSeen([START, START])
    }
    setRevealed(!revealed)
  }

  const [from, to] = revealed ? [MIN, MAX] : seen

  return (
    <div className="bank">
      <div className="bank__bar">
        <h4 className="mono-label">You be the bank</h4>
        <span className="mono-label bank__tag">{customers.toLocaleString('en-US')} real customers</span>
      </div>

      <div className="bank__body">
        <label className="bank__question" htmlFor="bank-threshold">
          Flag anyone with a default risk of <strong>{pick}%</strong> or more
        </label>
        <input
          id="bank-threshold"
          className="bank__slider"
          type="range"
          min={MIN}
          max={MAX}
          value={pick}
          onChange={move}
          aria-valuetext={`${pick}%: ${caught} of defaulters caught, ${falseAlarms[pick]} false alarms, cost versus no model: ${changeLabel.toLowerCase()}`}
        />

        <dl className="bank__stats">
          <div>
            <dt>Defaulters caught</dt>
            <dd>{caught}</dd>
          </div>
          <div>
            <dt>False alarms</dt>
            <dd>{falseAlarms[pick].toLocaleString('en-US')}</dd>
          </div>
          <div>
            <dt>Cost vs no model</dt>
            <dd className={change < 0 ? 'bank__good' : change > 0 ? 'bank__bad' : undefined}>{changeLabel}</dd>
          </div>
        </dl>

        <svg
          className="bank__chart"
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label="Cost per customer at each threshold. It is lowest between about 14 and 19 percent, and above 50 percent it rises past the cost of simply flagging everyone."
        >
          <g className="bank__baseline">
            <line x1={x(0)} x2={x(100)} y1={y(flagNobody)} y2={y(flagNobody)} />
            <text x={x(0)} y={y(flagNobody) - 6}>flag nobody</text>
            <line x1={x(0)} x2={x(100)} y1={y(flagEveryone)} y2={y(flagEveryone)} />
            <text x={x(100)} y={y(flagEveryone) + 16} textAnchor="end">flag everyone</text>
          </g>

          <line className="bank__axis" x1={x(0)} x2={x(100)} y1={H - PAD.bottom} y2={H - PAD.bottom} />
          <text className="bank__tick" x={x(0)} y={H - 10}>0%</text>
          <text className="bank__tick" x={x(50)} y={H - 10} textAnchor="middle">risk threshold</text>
          <text className="bank__tick" x={x(100)} y={H - 10} textAnchor="end">100%</text>

          <path className="bank__curve" d={linePath(from, to)} />

          {revealed && (
            <g className="bank__model">
              <line x1={x(MODEL_PICK)} x2={x(MODEL_PICK)} y1={y(cost(MODEL_PICK))} y2={H - PAD.bottom} />
              <circle cx={x(MODEL_PICK)} cy={y(cost(MODEL_PICK))} r="6" />
              <text x={x(MODEL_PICK) + 8} y={H - PAD.bottom - 7}>model: 17%</text>
            </g>
          )}

          <circle className="bank__you" cx={x(pick)} cy={y(cost(pick))} r="8" />
        </svg>

        <div className="bank__foot">
          <p className="hand bank__verdict" aria-live="polite">
            {revealed ? verdict(pick) : 'Drag to draw the cost curve. Can you find the lowest point?'}
          </p>
          <button type="button" className="bank__button mono-label" onClick={toggle}>
            {revealed ? 'Try again' : 'Show model’s pick'}
          </button>
        </div>

        <p className="bank__rule">Assumes a missed defaulter costs 5× a false alarm.</p>
      </div>
    </div>
  )
}
