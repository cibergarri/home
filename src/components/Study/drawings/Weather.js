// Social Science, unit 4 (We need air and water): the weather, as sketches, each 300 × 200 (the
// size of the glossary's drawings, so they explain the words too): the six of page 67 (sunny,
// sunny intervals, rainy, stormy, snowy, foggy), and windy and a rainbow.
import {
  INK, PAPER, YELLOW, MINT, PINK, SKY, ORANGE, RED, GREEN, BLUE, GREY, THIN,
  ink, Person,
} from './sketch';

const W = 300;

// The sky and a green field, the field from y 150.
function Field({ sky = '#d8efff', grass = '#9ed37f', children }) {
  return (
    <g>
      <rect width={W} height={200} fill={sky} />
      <path d={`M0 150 Q 80 136 150 148 T ${W} 144 L${W} 200 L0 200 Z`} fill={grass} />
      <path d={`M0 150 Q 80 136 150 148 T ${W} 144`} {...ink} strokeWidth={THIN} />
      {children}
    </g>
  );
}

function Sun({ x, y, r = 22 }) {
  const rays = [0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
    const a = (angle * Math.PI) / 180;
    return `M${x + Math.cos(a) * (r + 6)} ${y + Math.sin(a) * (r + 6)} L${x + Math.cos(a) * (r + 16)} ${y + Math.sin(a) * (r + 16)}`;
  });
  return (
    <g {...ink} strokeWidth={2.5}>
      <path d={rays.join(' ')} stroke={ORANGE} strokeWidth={4} />
      <circle cx={x} cy={y} r={r} fill={YELLOW} />
    </g>
  );
}

function Cloud({
  x, y, s = 1, fill = PAPER,
}) {
  return (
    <path
      d="M-40 14 Q -54 14 -52 0 Q -50 -14 -34 -12 Q -30 -32 -8 -30 Q 8 -44 26 -30 Q 48 -32 46 -10 Q 60 -6 56 8 Q 52 16 40 14 Z"
      transform={`translate(${x} ${y}) scale(${s})`}
      {...ink}
      strokeWidth={2.5 / s}
      fill={fill}
    />
  );
}

function Tree({ x, base = 150, colour = GREEN }) {
  return (
    <g {...ink} strokeWidth={2.5}>
      <path d={`M${x} ${base} L${x} ${base - 34}`} strokeWidth={5} stroke="#8a5a36" />
      <circle cx={x} cy={base - 50} r={22} fill={colour} />
    </g>
  );
}

export function Sunny() {
  return (
    <Field sky="#bfe4ff">
      <Sun x={238} y={52} r={26} />
      <Tree x={60} />
      <Person x={150} base={176} scale={0.9} shirt={PINK} hands={[[-30, -70], [30, -70]]} />
    </Field>
  );
}

export function SunnyIntervals() {
  return (
    <Field>
      <Sun x={200} y={52} />
      <Cloud x={230} y={70} s={1.1} />
      <Cloud x={80} y={50} s={0.8} />
      <Tree x={250} />
      <Person x={110} base={176} scale={0.9} shirt={MINT} />
    </Field>
  );
}

export function Rainy() {
  const drops = [];
  for (let x = 20; x < W; x += 26) {
    for (let y = 70 + (x % 3) * 8; y < 190; y += 34) drops.push(`M${x} ${y} L${x - 4} ${y + 10}`);
  }
  return (
    <Field sky="#c4d3e0" grass="#86b96d">
      <Cloud x={90} y={40} s={1.2} fill={GREY} />
      <Cloud x={220} y={44} s={1.1} fill={GREY} />
      <path d={drops.join(' ')} {...ink} stroke={BLUE} strokeWidth={2.5} />
      <g {...ink} strokeWidth={2.5}>
        <path d="M110 100 Q 150 64 190 100 Q 180 94 170 100 Q 160 94 150 100 Q 140 94 130 100 Q 120 94 110 100 Z" fill={RED} />
        <path d="M150 100 L150 128" />
      </g>
      <Person x={150} base={184} scale={0.85} shirt={YELLOW} hands={[[-22, -45], [0, -66]]} />
    </Field>
  );
}

export function Stormy() {
  return (
    <g>
      <rect width={W} height={200} fill="#4a4f6a" />
      <path d={`M0 160 Q 90 146 160 156 T ${W} 152 L${W} 200 L0 200 Z`} fill="#3d5a3a" />
      <Cloud x={90} y={44} s={1.3} fill="#8c93a8" />
      <Cloud x={220} y={38} s={1.2} fill="#8c93a8" />
      <path d="M160 70 L140 110 L158 110 L134 160 L178 100 L160 100 L176 70 Z" {...ink} strokeWidth={2.5} fill={YELLOW} />
      <path d="M40 80 L46 94 M250 86 L244 100 M70 120 L64 134 M232 126 L226 140" {...ink} stroke={SKY} strokeWidth={2.5} />
    </g>
  );
}

export function Snowy() {
  const flakes = [[30, 40], [80, 70], [130, 30], [190, 60], [250, 36], [280, 90], [40, 110], [110, 100], [150, 64], [170, 110]];
  return (
    <g>
      <rect width={W} height={200} fill="#dfe8f0" />
      <path d={`M0 146 Q 90 130 160 142 T ${W} 136 L${W} 200 L0 200 Z`} fill={PAPER} />
      <path d={`M0 146 Q 90 130 160 142 T ${W} 136`} {...ink} strokeWidth={THIN} />
      <g {...ink} strokeWidth={2.5}>
        <circle cx={220} cy={150} r={24} fill={PAPER} />
        <circle cx={220} cy={112} r={17} fill={PAPER} />
        <path d="M220 114 L236 118 L220 120 Z" fill={ORANGE} strokeWidth={1.5} />
        <circle cx={214} cy={108} r={2} fill={INK} stroke="none" />
        <circle cx={225} cy={108} r={2} fill={INK} stroke="none" />
        <path d="M204 130 Q 220 138 236 130" stroke={RED} strokeWidth={5} />
      </g>
      <Person x={90} base={178} scale={0.9} shirt={GREEN} hands={[[-30, -70], [30, -70]]} />
      <g {...ink} stroke={BLUE} strokeWidth={2}>
        {flakes.map(([x, y]) => (
          <path key={`${x}-${y}`} d={`M${x - 5} ${y} L${x + 5} ${y} M${x} ${y - 5} L${x} ${y + 5} M${x - 4} ${y - 4} L${x + 4} ${y + 4} M${x - 4} ${y + 4} L${x + 4} ${y - 4}`} />
        ))}
      </g>
    </g>
  );
}

export function Foggy() {
  return (
    <Field sky="#e2e5e9" grass="#b9c8b0">
      <g opacity={0.5}>
        <Tree x={70} colour="#8fae8f" />
        <Tree x={230} colour="#8fae8f" />
      </g>
      <Person x={150} base={178} scale={0.9} shirt={SKY} />
      <g {...ink} stroke="#aab2bd" strokeWidth={8}>
        <path d="M20 70 L140 70 M170 70 L280 70" />
        <path d="M0 100 L110 100 M150 100 L300 100" />
        <path d="M30 130 L200 130 M230 130 L290 130" />
      </g>
    </Field>
  );
}

export function Windy() {
  return (
    <Field>
      <Cloud x={70} y={44} s={0.8} />
      <g {...ink} strokeWidth={2.5}>
        <path d="M250 150 Q 246 130 252 116" strokeWidth={5} stroke="#8a5a36" />
        <path d="M252 116 Q 270 90 294 96 Q 286 120 252 116 Z" fill={GREEN} />
        <path d="M150 130 L214 54" strokeWidth={THIN} />
        <path d="M214 34 L232 54 L214 74 L196 54 Z" fill={PINK} />
        <path d="M214 74 Q 222 90 210 100 Q 220 110 208 120" strokeWidth={THIN} />
        <path d="M30 90 Q 60 80 90 90 T 150 90 M20 116 Q 50 106 80 116 T 130 116" stroke={BLUE} strokeWidth={2} />
      </g>
      <Person x={140} base={180} scale={0.9} shirt={ORANGE} hands={[[-22, -45], [12, -54]]} />
    </Field>
  );
}

export function Rainbow() {
  const bands = [RED, ORANGE, YELLOW, GREEN, BLUE];
  return (
    <Field>
      {bands.map((colour, i) => (
        <path key={colour} d={`M${40 + i * 10} 150 A ${110 - i * 10} ${110 - i * 10} 0 0 1 ${260 - i * 10} 150`} fill="none" stroke={colour} strokeWidth={10} />
      ))}
      <Sun x={262} y={40} r={18} />
      <Cloud x={70} y={40} s={0.8} fill={GREY} />
      <path d="M50 64 L46 74 M66 66 L62 76 M82 64 L78 74" {...ink} stroke={BLUE} strokeWidth={2} />
    </Field>
  );
}
