import { useState } from 'react';

const RADIUS_M = 100;
const MAX_M = 260;
/** SVG units per metre. */
const K = 1.7;

/** Drag a person toward the venue: clock-in only works inside the circle. */
export function GeoDemo() {
  const [d, setD] = useState(210);
  const inside = d <= RADIUS_M;
  // Walks in along the street from the lower right.
  const x = 600 + d * K * 0.9;
  const y = 330 + d * K * 0.44;

  return (
    <div className={`geo${inside ? ' is-in' : ''}`}>
      <svg className="geo__map" viewBox="0 0 1200 660" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <g className="geo__blocks">
          <path d="M-40 -40h330l60 190-120 110H-40z" />
          <path d="M350 -40h290l-20 170-210 20z" />
          <path d="M700 -40h540v150l-560 40z" />
          <path d="M-40 320l250-10 70 170-90 220H-40z" />
          <path d="M280 300l120-90 130 10 20 120-100 100-110-20z" />
          <path d="M660 210l540-40v170l-420-30-110-20z" />
          <path d="M330 500l130-20 180-90 180 100-40 210H270z" />
          <path d="M900 500l340 90v110H860z" />
        </g>
        <path className="geo__park" d="M1000 390l240 40v110l-280-80z" />
        <circle className="geo__zone" cx="600" cy="330" r={RADIUS_M * K} />
        <circle className="geo__venue" cx="600" cy="330" r="13" />
        <text className="geo__name" x="600" y="304" textAnchor="middle">
          Café Atlas
        </text>
        <line className="geo__line" x1="600" y1="330" x2={x} y2={y} />
        <g transform={`translate(${x} ${y})`} className="geo__me">
          <circle r="30" />
          <circle r="17" />
          <text y="6" textAnchor="middle">
            Y
          </text>
        </g>
      </svg>

      <div className="geo__panel">
        <label htmlFor="geo-range">
          Youssef is <output htmlFor="geo-range">{d} m</output> from the café
        </label>
        <input
          id="geo-range"
          type="range"
          min={0}
          max={MAX_M}
          step={5}
          value={MAX_M - d}
          onChange={(e) => setD(MAX_M - Number(e.target.value))}
          aria-valuetext={`${d} metres away, ${inside ? 'can clock in' : 'too far to clock in'}`}
        />
        <div className="geo__ends" aria-hidden>
          <span>On the way</span>
          <span>At the door</span>
        </div>
        <p className="geo__reply" aria-live="polite">
          {inside
            ? 'You’re clocked in at 08:57. Have a good shift, Youssef!'
            : 'You’re too far from Café Atlas to clock in. Send your location again when you arrive.'}
        </p>
      </div>
    </div>
  );
}
