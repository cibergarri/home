// Social Science, unit 3, pages 44–50: a mind map of the jobs, drawn as a sketchnote in felt-tip,
// with the Spanish in grey. 1200 × 900: the three types of jobs in columns (nature, manufacturing,
// services), and along the bottom the trade, from the raw material to the shop.

import {
  INK, PAPER, YELLOW, MINT, PINK, SKY, ORANGE, RED, GREEN, BLUE, BROWN, GREY, THIN,
  ink, Title, Hand, Marker, SketchDefs, Stick,
} from './sketch';

const R = 'url(#jobs-rough)';
const HEAD = 'url(#jobs-head)';

// An item of a column: a little drawing above its name and its Spanish.
function Item({
  x, y, en, es, children,
}) {
  return (
    <g>
      <g {...ink} filter={R}>{children}</g>
      <Hand x={x} y={y + 84} size={24} mid>{en}</Hand>
      <Hand x={x} y={y + 106} size={19} mid grey>{es}</Hand>
    </g>
  );
}

export default function JobsMap() {
  return (
    <g>
      <SketchDefs id="jobs" />

      {/* Jobs */}
      <g {...ink} filter={R}>
        <ellipse cx={600} cy={92} rx={190} ry={66} fill={YELLOW} />
        <ellipse cx={603} cy={89} rx={196} ry={70} strokeWidth={THIN} />
      </g>
      <Title x={600} y={96} size={54} mid>*Jobs*</Title>
      <Hand x={600} y={130} size={22} mid grey>los trabajos</Hand>
      <g {...ink} filter={R} markerEnd={HEAD}>
        <path d="M440 126 Q 300 160 220 206" />
        <path d="M600 160 L600 204" />
        <path d="M760 126 Q 900 160 980 206" />
      </g>

      {/* In nature */}
      <Marker x={52} y={222} width={330} colour={MINT} tilt={-1.2} />
      <Title x={217} y={248} size={36} mid>Jobs in *nature*</Title>
      <Hand x={217} y={282} size={21} mid>They obtain food and</Hand>
      <Hand x={217} y={306} size={21} mid>*raw materials*.</Hand>
      <Hand x={217} y={330} size={18} mid grey>sacan alimentos y materias primas</Hand>

      <Item x={130} y={352} en="Crop farming" es="agricultura">
        <path d="M110 408 L150 408" />
        <path d="M130 408 L130 370" stroke={GREEN} />
        <path d="M130 386 Q 112 380 108 364 Q 126 366 130 386 M130 380 Q 148 372 152 358 Q 134 360 130 380" fill={GREEN} strokeWidth={THIN} />
      </Item>
      <Item x={305} y={352} en="Livestock farming" es="ganadería">
        <path d="M296 398 L296 410 M316 398 L316 410" strokeWidth={THIN} />
        <path d="M284 392 Q 278 376 294 374 Q 302 362 314 370 Q 330 368 328 384 Q 330 398 312 398 Q 300 402 292 398 Q 280 400 284 392 Z" fill={PAPER} strokeWidth={THIN} />
        <ellipse cx={280} cy={382} rx={8} ry={7} fill={INK} />
      </Item>
      <Item x={130} y={478} en="Fishing" es="pesca">
        <path d="M100 512 Q 130 488 160 512 Q 130 534 100 512 Z" fill={SKY} />
        <path d="M160 512 L176 500 L176 524 Z" fill={SKY} strokeWidth={THIN} />
        <circle cx={114} cy={508} r={3} fill={INK} stroke="none" />
      </Item>
      <Item x={305} y={478} en="Mining" es="minería">
        <path d="M276 532 L290 504 L310 498 L332 512 L338 532 Z" fill={GREY} />
        <path d="M296 520 L304 512 M314 524 L322 516" strokeWidth={THIN} />
        <path d="M318 494 L346 470 M332 474 Q 346 462 356 474" strokeWidth={4} stroke={BROWN} />
      </Item>
      <Hand x={217} y={618} size={20} mid>*wood*, *wool*, *eggs*, *milk*, *fish*, *coal*…</Hand>

      {/* In manufacturing */}
      <Marker x={430} y={222} width={340} colour={ORANGE} tilt={1} />
      <Title x={600} y={248} size={36} mid>Jobs in *manufacturing*</Title>
      <Hand x={600} y={282} size={21} mid>They transform raw materials</Hand>
      <Hand x={600} y={306} size={21} mid>into *manufactured products*.</Hand>
      <Hand x={600} y={330} size={18} mid grey>transforman las materias primas en productos</Hand>

      <g {...ink} filter={R}>
        <rect x={446} y={366} width={70} height={46} fill={PINK} />
        <path d="M440 368 L481 340 L522 368 Z" fill={RED} />
        <path d="M466 412 L466 390 L486 390 L486 412" fill={PAPER} strokeWidth={THIN} />
        <rect x={446} y={482} width={86} height={50} fill={GREY} />
        <path d="M446 482 L446 462 L470 476 L470 462 L494 476 L494 462 L532 482" fill={GREY} strokeWidth={THIN} />
        <rect x={508} y={440} width={14} height={36} fill={GREY} />
        <path d="M514 434 Q 506 422 518 414 Q 530 406 524 396" strokeWidth={THIN} />
      </g>
      <Title x={548} y={372} size={30}>*Workshops*</Title>
      <Hand x={548} y={398} size={20}>small · *craftworkers*</Hand>
      <Hand x={548} y={420} size={20}>make it all by hand</Hand>
      <Hand x={548} y={442} size={17} grey>talleres · artesanos</Hand>
      <Title x={548} y={492} size={30}>*Factories*</Title>
      <Hand x={548} y={518} size={20}>large · big *machines*</Hand>
      <Hand x={548} y={540} size={20}>*factory workers*: one task</Hand>
      <Hand x={548} y={562} size={17} grey>fábricas · obreros</Hand>
      <Hand x={600} y={618} size={20} mid>*cotton* → T-shirt · *milk* → cheese</Hand>

      {/* In services */}
      <Marker x={820} y={222} width={330} colour={SKY} tilt={-1} />
      <Title x={985} y={248} size={36} mid>Jobs in *services*</Title>
      <Hand x={985} y={282} size={21} mid>They provide a *service*</Hand>
      <Hand x={985} y={306} size={21} mid>to other people.</Hand>
      <Hand x={985} y={330} size={18} mid grey>ayudan o atienden a los demás</Hand>

      <Item x={898} y={352} en="Health" es="sanidad">
        <rect x={878} y={366} width={40} height={40} rx={8} fill={PAPER} />
        <path d="M898 374 L898 398 M886 386 L910 386" stroke={RED} strokeWidth={6} />
      </Item>
      <Item x={1072} y={352} en="Education" es="educación">
        <rect x={1040} y={362} width={64} height={42} fill={GREEN} />
        <path d="M1050 376 L1070 376 M1050 388 L1090 388" stroke={PAPER} strokeWidth={THIN} />
        <path d="M1040 404 L1104 404" strokeWidth={5} stroke={BROWN} />
      </Item>
      <Item x={898} y={478} en="Transport" es="transporte">
        <rect x={862} y={488} width={74} height={40} rx={8} fill={YELLOW} />
        {[870, 892, 914].map(x => <rect key={x} x={x} y={495} width={16} height={13} fill={PAPER} strokeWidth={THIN} />)}
        <circle cx={880} cy={530} r={7} fill={PAPER} />
        <circle cx={918} cy={530} r={7} fill={PAPER} />
      </Item>
      <Item x={1072} y={478} en="Tourism" es="turismo">
        <Stick x={1050} y={496} r={9} />
        <path d="M1062 506 L1076 490 M1076 490 L1076 480" strokeWidth={THIN} />
        <path d="M1076 480 L1092 485 L1076 490" fill={PINK} strokeWidth={THIN} />
        <path d="M1090 534 L1090 506 L1104 494 L1118 506 L1118 534 Z" fill={ORANGE} strokeWidth={THIN} />
      </Item>
      <Hand x={985} y={618} size={20} mid>*doctors*, *teachers*, *vets*, *firefighters*…</Hand>

      {/* Trade */}
      <g {...ink} filter={R}>
        <rect x={40} y={660} width={1120} height={210} rx={22} fill="#fff8e1" strokeWidth={THIN} />
      </g>
      <Marker x={70} y={676} width={174} colour={YELLOW} tilt={-1.5} />
      <Title x={78} y={702} size={38}>*Trade*</Title>
      <Hand x={250} y={700} size={22}>buying and selling products</Hand>
      <Hand x={250} y={724} size={18} grey>el comercio: comprar y vender</Hand>

      <g {...ink} filter={R}>
        {/* Tree */}
        <path d="M104 834 L104 800" strokeWidth={5} stroke={BROWN} />
        <circle cx={104} cy={784} r={24} fill={GREEN} />
        {/* Factory */}
        <rect x={232} y={796} width={70} height={38} fill={GREY} />
        <path d="M232 796 L232 780 L250 792 L250 780 L268 792 L268 780 L302 796" fill={GREY} strokeWidth={THIN} />
        {/* Chair */}
        <path d="M402 834 L402 802 L436 802 L436 834 M402 802 L402 770 L410 770 L410 802" strokeWidth={4} stroke={BROWN} />
        <rect x={398} y={798} width={42} height={8} fill={ORANGE} strokeWidth={THIN} />
        {/* Shop */}
        <rect x={522} y={790} width={80} height={44} fill={PAPER} />
        <path d="M516 790 L608 790 L600 772 L524 772 Z" fill={RED} />
        <path d="M530 790 Q 538 800 546 790 Q 554 800 562 790 Q 570 800 578 790 Q 586 800 594 790" strokeWidth={THIN} />
        <rect x={552} y={808} width={20} height={26} fill={SKY} strokeWidth={THIN} />
      </g>
      <g {...ink} filter={R} markerEnd={HEAD}>
        <path d="M144 806 L218 806" />
        <path d="M314 806 L388 806" />
        <path d="M452 806 L508 806" />
      </g>
      <Hand x={104} y={862} size={20} mid>raw material</Hand>
      <Hand x={267} y={862} size={20} mid>factory</Hand>
      <Hand x={420} y={862} size={20} mid>product</Hand>
      <Hand x={562} y={862} size={20} mid>shop</Hand>

      <Hand x={660} y={770} size={22}>The *shop assistant* sells. The *consumer* buys.</Hand>
      <Hand x={660} y={794} size={18} grey>el dependiente vende · el consumidor compra</Hand>
      <Hand x={660} y={824} size={21}>Small shops · markets · supermarkets · shopping centres</Hand>
      <Hand x={660} y={852} size={21}>Pay with *cash* or a *bank card*, or buy online: *e-commerce*.</Hand>

      {/* A little coin and card */}
      <g {...ink} filter={R}>
        <circle cx={1100} cy={712} r={18} fill={YELLOW} />
        <rect x={1040} y={696} width={42} height={28} rx={4} fill={BLUE} />
        <path d="M1040 706 L1082 706" strokeWidth={4} />
      </g>
      <Hand x={1100} y={719} size={18} mid>€</Hand>
    </g>
  );
}
