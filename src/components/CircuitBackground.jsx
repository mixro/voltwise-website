// Subtle animated circuit behind the hero text: faint traces with slow red
// "current" pulses. Purely decorative; pulses are hidden when the visitor
// prefers reduced motion (see .circuit-pulses in index.css).

const traces = [
  'M0 120 H180 L220 160 H420 L460 120 H660',
  'M0 260 H90 L130 300 V420 L170 460 H360',
  'M60 0 V70 L100 110 H300 L340 70 V0',
  'M0 560 H140 L180 520 H330 L370 560 H560 L600 600 V700',
  'M520 0 V60 L560 100 V240 L520 280 H420',
  'M240 700 V620 L280 580 H460',
  'M700 180 V320 L660 360 H520 L480 400 V520',
  'M0 400 H60 L100 360 H200',
];

const nodes = [
  [660, 120], [360, 460], [420, 280], [460, 580], [200, 360], [480, 520], [300, 110], [130, 300],
];

// Which traces carry a pulse, how long one trip takes, and when it starts.
const pulses = [
  { t: 0, dur: '9s', delay: '0s' },
  { t: 1, dur: '11s', delay: '2.5s' },
  { t: 3, dur: '12s', delay: '5s' },
  { t: 4, dur: '10s', delay: '1.5s' },
  { t: 6, dur: '13s', delay: '7s' },
];

export default function CircuitBackground() {
  return (
    <svg className="circuit" viewBox="0 0 1200 700" preserveAspectRatio="xMinYMid slice" aria-hidden="true" focusable="false">
      <g className="circuit-base">
        {traces.map((d) => (
          <path key={d} d={d} />
        ))}
        <rect x="380" y="410" width="88" height="56" rx="6" />
        <rect x="560" y="430" width="64" height="44" rx="6" />
        {nodes.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="5" />
        ))}
      </g>
      <g className="circuit-pulses">
        {pulses.map((p) => (
          <path
            key={p.t}
            d={traces[p.t]}
            pathLength="1000"
            style={{ animationDuration: p.dur, animationDelay: p.delay }}
          />
        ))}
      </g>
    </svg>
  );
}
