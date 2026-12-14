// Social Science, unit 3 (We work efficiently): little sketches, each 320 × 200. The products made
// from raw materials (page 47), a responsible shopper and one who is not (page 51), and the three
// jobs of Check your progress (page 55): a dentist, a farmer with sheep and a factory worker.
import {
  INK, PENCIL, PAPER, YELLOW, MINT, PINK, SKY, ORANGE, RED, GREEN, BLUE, BROWN, GREY, THIN,
  ink, Person,
} from './sketch';

const Plain = ({ children }) => (
  <g>
    <rect width={320} height={200} fill="#fbf6ee" />
    {children}
  </g>
);

// A T-shirt, made from cotton.
export function TShirt() {
  return (
    <Plain>
      <g {...ink} strokeWidth={3}>
        <path d="M120 34 Q 160 52 200 34 L256 62 L236 102 L214 92 L214 176 L106 176 L106 92 L84 102 L64 62 Z" fill={SKY} />
        <path d="M120 34 Q 160 70 200 34" fill="none" stroke={RED} strokeWidth={6} />
      </g>
    </Plain>
  );
}

// A gold ring, made from gold.
export function Ring() {
  return (
    <Plain>
      <g {...ink} strokeWidth={3}>
        <ellipse cx={160} cy={108} rx={70} ry={52} fill={YELLOW} />
        <ellipse cx={160} cy={102} rx={52} ry={36} fill="#fbf6ee" />
        <path d="M110 84 Q 120 70 140 66" stroke={PAPER} strokeWidth={5} />
      </g>
    </Plain>
  );
}

// A piece of cheese with holes, made from milk.
export function Cheese() {
  return (
    <Plain>
      <g {...ink} strokeWidth={3}>
        <path d="M70 150 L250 150 L250 90 L70 120 Z" fill="#ffd866" />
        <path d="M70 120 L190 50 L250 90 Z" fill="#ffe9a3" />
        {[[110, 132, 8], [160, 124, 11], [214, 118, 7], [226, 136, 6], [140, 142, 5]].map(([cx, cy, r]) => (
          <circle key={cx} cx={cx} cy={cy} r={r} fill="#f0bf3c" strokeWidth={2} />
        ))}
        <ellipse cx={176} cy={80} rx={10} ry={5} fill="#f0bf3c" strokeWidth={2} />
      </g>
    </Plain>
  );
}

// A wooden toy train, made from wood.
export function ToyTrain() {
  return (
    <Plain>
      <g {...ink} strokeWidth={3}>
        <rect x={150} y={56} width={100} height={84} fill="#e9c08a" />
        <rect x={164} y={70} width={30} height={26} fill={PAPER} strokeWidth={2} />
        <rect x={206} y={70} width={30} height={26} fill={PAPER} strokeWidth={2} />
        <path d="M144 56 L256 56 L250 44 L150 44 Z" fill={BROWN} />
        <rect x={70} y={96} width={84} height={44} fill={RED} />
        <rect x={84} y={62} width={22} height={34} fill={INK} />
        <path d="M78 62 L112 62" strokeWidth={6} />
        <path d="M56 140 L70 120 L70 140 Z" fill={RED} />
        {[96, 136, 180, 228].map(cx => <circle key={cx} cx={cx} cy={150} r={18} fill={RED} />)}
        {[96, 136, 180, 228].map(cx => <circle key={`hub-${cx}`} cx={cx} cy={150} r={5} fill={YELLOW} strokeWidth={2} />)}
      </g>
    </Plain>
  );
}

// The checkout of a supermarket: shelves behind, the till on the left.
function Supermarket({ children }) {
  return (
    <g>
      <rect width={320} height={200} fill="#fff2c4" />
      <g {...ink} strokeWidth={THIN} stroke={PENCIL}>
        {[30, 62, 94].map(y => <path key={y} d={`M150 ${y} L316 ${y}`} />)}
        {[166, 196, 228, 262, 292].map(x => <rect key={x} x={x} y={40} width={14} height={20} fill={PAPER} />)}
        {[170, 204, 240, 276].map(x => <rect key={x} x={x} y={72} width={18} height={20} fill={MINT} />)}
      </g>
      <rect y={182} width={320} height={18} fill="#e6d3a6" />
      <path d="M0 182 L320 182" {...ink} strokeWidth={THIN} />
      <g {...ink} strokeWidth={2.5}>
        <rect x={8} y={110} width={92} height={72} fill={RED} />
        <rect x={34} y={74} width={34} height={26} fill={INK} />
        <path d="M51 100 L51 110" />
      </g>
      {children}
    </g>
  );
}

// A shopping trolley, with the bottom of its basket at y 150 and its handle at `x` + 90.
function Trolley({ x, children }) {
  return (
    <g {...ink} strokeWidth={2.5}>
      {children}
      <path d={`M${x} 110 L${x + 90} 110 L${x + 80} 150 L${x + 8} 150 Z`} fill="rgba(255,255,255,0.4)" />
      <path d={`M${x + 20} 112 L${x + 22} 148 M${x + 44} 112 L${x + 44} 148 M${x + 68} 112 L${x + 66} 148`} strokeWidth={1.5} />
      <path d={`M${x + 90} 110 L${x + 100} 96 M${x + 8} 150 L${x + 4} 168 L${x + 84} 168`} />
      <circle cx={x + 14} cy={176} r={6} fill={PAPER} />
      <circle cx={x + 74} cy={176} r={6} fill={PAPER} />
    </g>
  );
}

// Buys only what she needs, with a reusable net bag.
export function ReusableBag() {
  return (
    <Supermarket>
      <Trolley x={110}>
        <rect x={134} y={96} width={18} height={14} fill={SKY} />
        <rect x={158} y={92} width={14} height={18} fill={PAPER} />
      </Trolley>
      <Person x={250} base={186} scale={1.1} shirt={INK} hands={[[-30, -60], [26, -50]]} />
      <g {...ink} strokeWidth={2}>
        <path d="M272 132 Q 260 110 270 104 Q 282 110 280 132" fill="none" />
        <path d="M262 132 L292 132 L286 170 L268 170 Z" fill="none" stroke={RED} strokeWidth={2.5} />
        <path d="M266 144 L290 144 M267 156 L288 156 M276 132 L276 170" stroke={RED} strokeWidth={1.5} />
        <circle cx={276} cy={160} r={6} fill={ORANGE} strokeWidth={1.5} />
      </g>
    </Supermarket>
  );
}

// Fills the trolley high, much more than he needs, and takes plastic bags.
export function PlasticBags() {
  return (
    <Supermarket>
      <Trolley x={110}>
        <rect x={116} y={66} width={30} height={44} fill={ORANGE} />
        <rect x={146} y={52} width={26} height={58} fill={SKY} />
        <rect x={170} y={72} width={26} height={38} fill={PINK} />
        <circle cx={136} cy={56} r={12} fill={GREEN} />
        <rect x={152} y={30} width={20} height={22} fill={YELLOW} />
        <path d="M176 60 L200 40 L204 62 Z" fill={RED} />
      </Trolley>
      <Person x={256} base={186} scale={1.1} shirt="#8f6bd1" hands={[[-30, -56], [30, -50]]} />
      <g {...ink} strokeWidth={2}>
        {[[276, 134], [296, 128]].map(([x, y]) => (
          <g key={x}>
            <path d={`M${x - 10} ${y} L${x + 10} ${y} L${x + 14} ${y + 40} L${x - 14} ${y + 40} Z`} fill={PAPER} />
            <path d={`M${x - 6} ${y} Q ${x} ${y - 14} ${x + 6} ${y}`} />
          </g>
        ))}
      </g>
    </Supermarket>
  );
}

// A dentist looking at a girl's teeth, in the dentist's chair under the lamp.
export function Dentist() {
  return (
    <g>
      <rect width={320} height={200} fill="#e8f4fb" />
      <rect y={182} width={320} height={18} fill="#cfdde8" />
      <g {...ink} strokeWidth={2.5}>
        <path d="M40 40 L130 40 L130 54" />
        <path d="M112 54 L148 54 L142 70 L118 70 Z" fill={YELLOW} />
        <path d="M30 120 L60 92 L170 120 L176 140 L70 140 Z" fill={SKY} />
        <path d="M110 140 L110 182 M80 182 L140 182" strokeWidth={5} />
        <path d="M70 120 Q 120 104 160 120 L150 132 L80 132 Z" fill={MINT} />
        <circle cx={58} cy={100} r={14} fill="#ffd9b8" />
        <path d="M46 92 Q 50 80 64 84 Q 74 88 70 98" fill={BROWN} strokeWidth={1.5} />
        <ellipse cx={66} cy={106} rx={3} ry={4} fill={INK} strokeWidth={1} />
      </g>
      <Person x={220} base={184} scale={1.25} shirt={PAPER} hair={INK} hands={[[-64, -76], [-30, -50]]} />
      <g {...ink} strokeWidth={2}>
        <path d="M140 89 L76 103" />
        <circle cx={73} cy={104} r={4} fill={GREY} />
        <rect x={205} y={67} width={30} height={12} rx={4} fill={MINT} strokeWidth={1.5} />
      </g>
    </g>
  );
}

// A farmer on a tractor in a green field with a flock of sheep.
export function FarmerWithSheep() {
  const sheep = (x, y, s = 1) => (
    <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${s})`} {...ink} strokeWidth={2}>
      <path d="M-6 8 L-6 18 M8 8 L8 18" />
      <path d="M-16 4 Q -20 -8 -8 -10 Q -2 -18 8 -12 Q 20 -14 18 0 Q 20 10 6 10 Q -4 14 -10 10 Q -20 12 -16 4 Z" fill={PAPER} />
      <ellipse cx={-18} cy={-2} rx={6} ry={5} fill={INK} />
    </g>
  );
  return (
    <g>
      <rect width={320} height={200} fill="#dff0fb" />
      <path d="M0 96 Q 80 70 160 90 T 320 84 L320 200 L0 200 Z" fill="#9ed37f" />
      <path d="M0 96 Q 80 70 160 90 T 320 84" {...ink} strokeWidth={THIN} />
      <g {...ink} strokeWidth={THIN} fill={GREEN}>
        <circle cx={40} cy={74} r={12} />
        <circle cx={286} cy={70} r={10} />
      </g>
      <g {...ink} strokeWidth={2.5}>
        <rect x={52} y={96} width={52} height={42} fill={RED} />
        <path d="M58 96 L58 68 L98 68 L98 96" fill="none" />
        <rect x={104} y={112} width={40} height={26} fill={RED} />
        <path d="M128 112 L128 96" strokeWidth={4} />
        <circle cx={70} cy={146} r={22} fill={INK} />
        <circle cx={70} cy={146} r={8} fill={GREY} />
        <circle cx={132} cy={152} r={12} fill={INK} />
        <circle cx={132} cy={152} r={4} fill={GREY} />
        <circle cx={78} cy={80} r={8} fill="#ffd9b8" strokeWidth={2} />
        <path d="M70 76 Q 78 66 86 76 Z" fill={BROWN} strokeWidth={1.5} />
        <path d="M78 88 L78 96" />
      </g>
      {[[186, 132], [224, 120], [262, 140], [210, 160], [254, 172], [292, 118], [170, 176]].map(([x, y]) => sheep(x, y, 1.15))}
    </g>
  );
}

// A factory worker putting wheels on bicycles on a conveyor belt.
export function FactoryWorker() {
  return (
    <g>
      <rect width={320} height={200} fill="#e4e8ee" />
      <g {...ink} strokeWidth={THIN} stroke={PENCIL}>
        <path d="M0 40 L320 40 M0 44 L320 44" />
        {[40, 120, 200, 280].map(x => <path key={x} d={`M${x} 44 L${x} 64 M${x - 10} 64 L${x + 10} 64`} />)}
        <rect x={250} y={80} width={56} height={60} fill={ORANGE} />
        <path d="M250 100 L306 100 M278 80 L278 140" />
      </g>
      <Person x={120} base={150} scale={1.2} shirt={BLUE} hair={BROWN} hands={[[30, -60], [44, -56]]} />
      <g {...ink} strokeWidth={2.5}>
        <rect x={0} y={128} width={320} height={22} fill={BLUE} />
        {[20, 70, 120, 170, 220, 270].map(x => <circle key={x} cx={x} cy={139} r={6} fill={GREY} strokeWidth={2} />)}
        <path d="M30 150 L30 196 M290 150 L290 196" strokeWidth={4} />
        <circle cx={166} cy={92} r={26} fill="none" stroke={INK} strokeWidth={5} />
        <circle cx={166} cy={92} r={5} fill={RED} />
        <path d="M166 66 L166 118 M140 92 L192 92" strokeWidth={1.5} />
        <circle cx={240} cy={108} r={18} fill="none" stroke={RED} strokeWidth={5} />
        <path d="M222 108 L258 108 M240 90 L240 126" strokeWidth={1.5} />
      </g>
    </g>
  );
}
