// Subtle animated circuit behind the hero text: faint traces with slow red
// "current" pulses. Two drawings: a wide one for desktop and a tall one for
// phones (CSS shows one at a time). Purely decorative; pulses are hidden when
// the visitor prefers reduced motion (see .circuit-pulses in index.css).

const wide = {
  viewBox: '0 0 1200 700',
  align: 'xMinYMid slice',
  traces: [
    'M0 120 H180 L220 160 H420 L460 120 H660',
    'M0 260 H90 L130 300 V420 L170 460 H360',
    'M60 0 V70 L100 110 H300 L340 70 V0',
    'M0 560 H140 L180 520 H330 L370 560 H560 L600 600 V700',
    'M520 0 V60 L560 100 V240 L520 280 H420',
    'M240 700 V620 L280 580 H460',
    'M700 180 V320 L660 360 H520 L480 400 V520',
    'M0 400 H60 L100 360 H200',
  ],
  chips: [
    [380, 410, 88, 56],
    [560, 430, 64, 44],
  ],
  nodes: [[660, 120], [360, 460], [420, 280], [460, 580], [200, 360], [480, 520], [300, 110], [130, 300]],
  pulses: [
    { t: 0, dur: '9s', delay: '0s' },
    { t: 1, dur: '11s', delay: '2.5s' },
    { t: 3, dur: '12s', delay: '5s' },
    { t: 4, dur: '10s', delay: '1.5s' },
    { t: 6, dur: '13s', delay: '7s' },
  ],
};

const tall = {
  viewBox: '0 0 400 800',
  align: 'xMidYMin slice',
  traces: [
    'M0 90 H120 L150 120 H260 L290 90 H400',
    'M40 0 V40 L70 70 H200',
    'M400 200 H330 L300 230 V330 L270 360 H160',
    'M0 300 H60 L90 330 V450 L120 480 H240',
    'M400 520 H300 L270 550 H120 L90 580 V800',
    'M0 660 H80 L110 630 H230 L260 660 H400',
    'M200 800 V740 L230 710 H340',
  ],
  chips: [[250, 440, 70, 44]],
  nodes: [[200, 70], [160, 360], [240, 480], [340, 710], [400, 90]],
  pulses: [
    { t: 0, dur: '7s', delay: '0s' },
    { t: 2, dur: '8s', delay: '2s' },
    { t: 3, dur: '9s', delay: '4s' },
    { t: 4, dur: '10s', delay: '1s' },
    { t: 5, dur: '8s', delay: '5.5s' },
  ],
};

function Circuit({ data, className }) {
  return (
    <svg
      className={`circuit ${className}`}
      viewBox={data.viewBox}
      preserveAspectRatio={data.align}
      aria-hidden="true"
      focusable="false"
    >
      <g className="circuit-base">
        {data.traces.map((d) => (
          <path key={d} d={d} />
        ))}
        {data.chips.map(([x, y, w, h]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="6" />
        ))}
        {data.nodes.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="5" />
        ))}
      </g>
      <g className="circuit-pulses">
        {data.pulses.map((p) => (
          <path
            key={p.t}
            d={data.traces[p.t]}
            pathLength="1000"
            style={{ animationDuration: p.dur, animationDelay: p.delay }}
          />
        ))}
      </g>
    </svg>
  );
}

export default function CircuitBackground() {
  return (
    <>
      <Circuit data={wide} className="circuit-wide" />
      <Circuit data={tall} className="circuit-tall" />
    </>
  );
}
