// Social Science, unit 4, pages 58–63: the water cycle, drawn as a sketchnote in felt-tip, with the
// Spanish in grey. 1200 × 880: the sea, the mountains, the Sun and the clouds, with the four stages
// numbered as on page 62, and along the bottom the three states of water and how it changes state.

import {
  PAPER, YELLOW, MINT, SKY, ORANGE, GREEN, BLUE, GREY, THIN,
  ink, Title, Hand, Marker, SketchDefs,
} from './sketch';

const R = 'url(#water-cycle-rough)';
const HEAD = 'url(#water-cycle-head)';

// A numbered stage: its number in a circle, its title and two lines.
function Stage({
  x, y, n, title, es, lines,
}) {
  return (
    <g>
      <g {...ink} filter={R}>
        <circle cx={x + 18} cy={y - 12} r={18} fill={YELLOW} />
      </g>
      <Title x={x + 18} y={y - 2} size={26} mid>{String(n)}</Title>
      <Title x={x + 46} y={y} size={30}>{title}</Title>
      <Hand x={x + 46} y={y + 22} size={17} grey>{es}</Hand>
      {lines.map((line, i) => <Hand key={line} x={x} y={y + 50 + i * 24} size={21}>{line}</Hand>)}
    </g>
  );
}

export default function WaterCycleMap() {
  return (
    <g>
      <SketchDefs id="water-cycle" />

      <Marker x={384} y={20} width={432} colour={SKY} tilt={-1} height={44} />
      <Title x={600} y={56} size={46} mid>The *water cycle*</Title>
      <Hand x={600} y={84} size={20} mid grey>el ciclo del agua: el agua cambia de estado y se mueve</Hand>

      {/* The landscape */}
      <g {...ink} filter={R}>
        <path d="M40 500 L640 500 L640 540 L40 540 Z" fill={BLUE} opacity={0.85} />
        <path d="M60 516 Q 90 506 120 516 M200 520 Q 230 510 260 520 M380 514 Q 410 504 440 514" stroke={PAPER} strokeWidth={THIN} />
        <path d="M640 540 L640 500 L760 330 L840 410 L940 250 L1060 400 L1160 540 Z" fill={GREEN} />
        <path d="M912 290 L940 250 L968 290 L954 284 L940 296 L926 284 Z" fill={PAPER} strokeWidth={THIN} />
        <path d="M744 352 L760 330 L776 352 Z" fill={PAPER} strokeWidth={THIN} />
        <path d="M940 330 Q 900 400 850 430 Q 780 470 700 490 Q 660 498 640 504" stroke={BLUE} strokeWidth={9} />
      </g>
      <Hand x={150} y={576} size={24}>sea</Hand>
      <Hand x={196} y={576} size={18} grey>mar</Hand>
      <Hand x={790} y={470} size={22}>river</Hand>
      <Hand x={790} y={490} size={17} grey>río</Hand>

      {/* The Sun and the clouds */}
      <g {...ink} filter={R}>
        <path d="M150 140 L150 112 M150 248 L150 276 M96 194 L68 194 M204 194 L232 194 M112 156 L92 136 M188 232 L208 252 M188 156 L208 136 M112 232 L92 252" stroke={ORANGE} strokeWidth={5} />
        <circle cx={150} cy={194} r={44} fill={YELLOW} />
        <path d="M600 190 Q 576 190 578 170 Q 582 150 606 154 Q 614 124 646 128 Q 668 106 694 128 Q 726 124 724 154 Q 748 160 742 182 Q 736 194 718 192 Z" fill={PAPER} />
        <path d="M820 220 Q 796 220 798 200 Q 802 180 826 184 Q 834 154 866 158 Q 888 136 914 158 Q 946 154 944 184 Q 968 190 962 212 Q 956 224 938 222 Z" fill={GREY} />
      </g>
      {/* 1. Evaporation, from the sea up */}
      <g {...ink} filter={R} markerEnd={HEAD} strokeWidth={2.5}>
        <path d="M300 480 Q 290 440 306 400 Q 322 360 312 320" />
        <path d="M380 480 Q 370 440 386 400 Q 402 360 392 320" />
        <path d="M460 480 Q 450 440 466 400 Q 482 360 472 320" />
      </g>
      {/* 2. Condensation: across to the cloud */}
      <g {...ink} filter={R} markerEnd={HEAD}>
        <path d="M490 290 Q 520 210 568 184" />
        <path d="M744 170 Q 780 160 800 190" />
      </g>
      {/* 3. Precipitation over the mountains */}
      <g {...ink} stroke={BLUE} strokeWidth={3}>
        {[830, 860, 890, 920, 950].map(x => <path key={x} d={`M${x} 236 L${x - 8} 256 M${x - 14} 270 L${x - 22} 290`} />)}
      </g>
      {/* 4. Back to the sea */}
      <g {...ink} filter={R} markerEnd={HEAD}>
        <path d="M720 520 Q 680 560 600 560" />
      </g>

      <Stage x={240} y={612} n={1} title="Evaporate" es="se evapora" lines={['The Sun heats the water.', 'It turns into *water vapour*.']} />
      <Stage x={250} y={150} n={2} title="Condense" es="se condensa" lines={['Water vapour gets cold:', 'tiny droplets form *clouds*.']} />
      <Stage x={986} y={112} n={3} title="Precipitation" es="precipitación" lines={['Drops fall as *rain*,', '*hail* or *snow*.']} />
      <Stage x={700} y={612} n={4} title="Back to the sea" es="vuelve al mar" lines={['Rain falls into rivers', 'and returns to the sea.']} />

      {/* The three states of water */}
      <g {...ink} filter={R}>
        <rect x={40} y={710} width={1120} height={150} rx={22} fill="#eef7ff" strokeWidth={THIN} />
        <rect x={110} y={770} width={36} height={36} rx={5} fill={SKY} />
        <rect x={140} y={782} width={30} height={30} rx={5} fill={MINT} />
        <path d="M520 760 L540 760 L536 812 L524 812 Z" fill={PAPER} />
        <path d="M518 790 L542 790 L538 812 L522 812 Z" fill={BLUE} strokeWidth={THIN} />
        <path d="M920 812 L920 790 L970 790 L970 812 Z" fill={GREY} />
        <path d="M930 780 Q 924 768 932 758 M946 780 Q 940 766 948 754 M960 780 Q 954 768 962 758" strokeWidth={THIN} />
      </g>
      <Title x={196} y={780} size={28}>*Solid*</Title>
      <Hand x={196} y={804} size={20}>ice</Hand>
      <Hand x={196} y={826} size={17} grey>sólido · hielo</Hand>
      <Title x={560} y={780} size={28}>*Liquid*</Title>
      <Hand x={560} y={804} size={20}>water: no fixed shape</Hand>
      <Hand x={560} y={826} size={17} grey>líquido · agua</Hand>
      <Title x={988} y={780} size={28}>*Gaseous*</Title>
      <Hand x={988} y={804} size={20}>water vapour</Hand>
      <Hand x={988} y={826} size={17} grey>gaseoso · vapor de agua</Hand>

      <g {...ink} filter={R} markerEnd={HEAD} strokeWidth={2.5}>
        <path d="M300 760 Q 400 734 500 760" />
        <path d="M500 822 Q 400 848 300 822" />
        <path d="M680 776 Q 790 750 900 776" />
      </g>
      <Hand x={400} y={738} size={19} mid>melts (hot)</Hand>
      <Hand x={400} y={858} size={19} mid>freezes (cold)</Hand>
      <Hand x={790} y={752} size={19} mid>evaporates (hot)</Hand>
      <Hand x={790} y={812} size={19} mid>condenses (cold)</Hand>
      <g {...ink} filter={R} markerEnd={HEAD} strokeWidth={2.5}>
        <path d="M900 826 Q 790 846 680 826" />
      </g>
      <Hand x={110} y={736} size={20} grey>los tres estados del agua</Hand>
    </g>
  );
}
