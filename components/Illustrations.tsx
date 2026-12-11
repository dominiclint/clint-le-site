import type { Service } from '@/lib/data';

const L = '#c6ff4d', P = '#9b72ff', INK = '#0e0f14', PANEL = '#171921', LINE = '#2d3040', SOFT = '#e9e8e3';

function Defs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={L} /><stop offset="1" stopColor={P} /></linearGradient>
      <linearGradient id={`${id}-p`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7e57f0" /><stop offset="1" stopColor="#3a2a8c" /></linearGradient>
      <radialGradient id={`${id}-glow`} cx=".5" cy=".5" r=".5"><stop offset="0" stopColor={P} stopOpacity=".45" /><stop offset="1" stopColor={P} stopOpacity="0" /></radialGradient>
    </defs>
  );
}
const Frame = ({ id, children, label }: { id: string; children: React.ReactNode; label: string }) => (
  <svg viewBox="0 0 480 340" role="img" aria-label={label} className="illo">
    <Defs id={id} />
    <rect width="480" height="340" rx="18" fill="#101118" />
    <circle cx="240" cy="170" r="190" fill={`url(#${id}-glow)`} />
    <g stroke={LINE} strokeWidth="1" opacity=".45">{[...Array(9)].map((_, i) => <line key={i} x1={i * 60} y1="0" x2={i * 60} y2="340" />)}{[...Array(6)].map((_, i) => <line key={i} x1="0" y1={i * 68} x2="480" y2={i * 68} />)}</g>
    {children}
  </svg>
);
const Bar = ({ x, y, w, c = SOFT, o = 0.9, h = 7 }: { x: number; y: number; w: number; c?: string; o?: number; h?: number }) => <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={c} opacity={o} />;
const Dots = ({ x, y }: { x: number; y: number }) => <g>{[0, 1, 2].map(i => <circle key={i} cx={x + i * 11} cy={y} r="3" fill={['#ff6b6b', '#ffd166', L][i]} />)}</g>;
const Spark = ({ x, y, s = 1, c = L }: { x: number; y: number; s?: number; c?: string }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0-14C1-5 5-1 14 0 5 1 1 5 0 14-1 5-5 1-14 0-5-1-1-5 0-14Z" fill={c} />;
const Cursor = ({ x, y }: { x: number; y: number }) => <path transform={`translate(${x} ${y})`} d="M0 0l0 26 7-7 6 13 6-3-6-13 10 0z" fill="#fff" stroke={INK} strokeWidth="2" strokeLinejoin="round" />;

function Business() {
  const id = 'biz';
  return (
    <Frame id={id} label="Business website illustration">
      <rect x="40" y="48" width="320" height="226" rx="12" fill={PANEL} stroke={LINE} />
      <Dots x={58} y={66} />
      <rect x="130" y="58" width="150" height="16" rx="8" fill={INK} stroke={LINE} />
      <Bar x={58} y={92} w={40} c={L} /><Bar x={260} y={92} w={22} o={0.4} /><Bar x={290} y={92} w={22} o={0.4} /><Bar x={320} y={92} w={22} o={0.4} />
      <rect x="58" y="112" width="284" height="86" rx="8" fill={`url(#${id}-p)`} />
      <Bar x={74} y={130} w={120} h={11} /><Bar x={74} y={149} w={90} h={11} /><Bar x={74} y={172} w={70} c={SOFT} o={0.5} h={5} />
      <rect x="250" y="136" width="76" height="50" rx="8" fill={`url(#${id}-g)`} opacity=".95" />
      <circle cx="288" cy="161" r="14" fill={INK} opacity=".35" />
      {[0, 1, 2].map(i => <g key={i}><rect x={58 + i * 97} y="210" width="90" height="50" rx="8" fill={INK} stroke={LINE} /><circle cx={74 + i * 97} cy="226" r="7" fill={i === 1 ? L : P} /><Bar x={88 + i * 97} y={222} w={40} o={0.7} h={5} /><Bar x={68 + i * 97} y={240} w={64} o={0.35} h={5} /></g>)}
      <rect x="338" y="104" width="112" height="190" rx="18" fill={INK} stroke="#3a3d50" strokeWidth="2" />
      <rect x="348" y="120" width="92" height="64" rx="8" fill={`url(#${id}-g)`} />
      <Bar x={352} y={198} w={70} h={7} /><Bar x={352} y={212} w={50} o={0.4} h={5} />
      <rect x="352" y="232" width="84" height="22" rx="11" fill={L} /><Bar x={376} y={240} w={36} c={INK} h={6} />
      <Bar x={352} y={266} w={30} o={0.3} h={5} />
      <g transform="translate(36 244) rotate(-6)"><rect width="104" height="46" rx="14" fill={L} /><path d="M18 46l-4 16 18-16" fill={L} /><circle cx="30" cy="23" r="4" fill={INK} /><circle cx="52" cy="23" r="4" fill={INK} /><circle cx="74" cy="23" r="4" fill={INK} /></g>
      <Spark x={410} y={64} s={1.1} /><Spark x={448} y={96} s={0.6} c={P} /><Spark x={30} y={40} s={0.7} c={P} />
    </Frame>
  );
}

function Landing() {
  const id = 'lp';
  return (
    <Frame id={id} label="Landing page illustration">
      {[150, 110, 70].map((r, i) => <circle key={r} cx="340" cy="150" r={r} fill="none" stroke={i === 2 ? L : P} strokeWidth="1.4" strokeDasharray={i === 1 ? '4 6' : '0'} opacity={0.5 + i * 0.2} />)}
      <circle cx="340" cy="150" r="22" fill={`url(#${id}-g)`} />
      <rect x="50" y="36" width="190" height="270" rx="14" fill={PANEL} stroke={LINE} />
      <Dots x={66} y={54} />
      <rect x="66" y="76" width="158" height="66" rx="8" fill={`url(#${id}-p)`} />
      <Bar x={78} y={90} w={92} h={10} /><Bar x={78} y={106} w={70} h={10} /><Bar x={78} y={126} w={50} c={SOFT} o={0.5} h={5} />
      <rect x="66" y="156" width="158" height="38" rx="19" fill={L} />
      <Bar x={102} y={171} w={86} c={INK} h={8} />
      {[0, 1, 2].map(i => <g key={i}><circle cx={80} cy={220 + i * 24} r="7" fill={i === 0 ? L : 'none'} stroke={i === 0 ? L : P} strokeWidth="2" /><Bar x={96} y={217 + i * 24} w={110 - i * 20} o={0.55} h={6} /></g>)}
      <Cursor x={178} y={176} />
      <g transform="translate(300 220)">
        <rect width="150" height="80" rx="12" fill={PANEL} stroke={LINE} />
        <polyline points="14,62 44,46 70,52 100,28 134,16" fill="none" stroke={L} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="134" cy="16" r="6" fill={L} />
        <Bar x={14} y={12} w={40} o={0.5} h={5} />
      </g>
      <g transform="translate(396 60) rotate(12)"><path d="M0 40C0 12 14-6 28-16c14 10 28 28 28 56l-14 10H14z" fill={SOFT} /><circle cx="28" cy="20" r="8" fill={P} /><path d="M14 50l-14 18 18-4zM42 50l14 18-18-4z" fill={L} /><path d="M20 62h16l-8 20z" fill="#ffb347" /></g>
      <Spark x={290} y={44} s={0.8} /><Spark x={456} y={188} s={0.7} c={P} />
    </Frame>
  );
}

function Store() {
  const id = 'shop';
  const items = [{ x: 60, c1: '#d9cbb9', c2: '#a89377' }, { x: 170, c1: '#9b72ff', c2: '#4d34b8' }, { x: 280, c1: L, c2: '#6aa30f' }];
  return (
    <Frame id={id} label="E-commerce store illustration">
      <rect x="36" y="40" width="380" height="250" rx="12" fill={PANEL} stroke={LINE} />
      <Dots x={54} y={58} />
      <Bar x={300} y={55} w={30} o={0.4} /><Bar x={340} y={55} w={30} o={0.4} />
      <circle cx="392" cy="58" r="11" fill={L} /><path d="M386 55h12l-1.5 8h-9z" fill={INK} />
      {items.map((it, i) => (
        <g key={i}>
          <rect x={it.x} y="84" width="96" height="140" rx="10" fill={INK} stroke={LINE} />
          <rect x={it.x + 8} y="92" width="80" height="80" rx="8" fill={`url(#${id}-g)`} opacity="0" />
          <rect x={it.x + 8} y="92" width="80" height="80" rx="8" fill={it.c1} />
          {i === 0 && <g><rect x={it.x + 33} y="104" width="30" height="58" rx="8" fill={it.c2} /><rect x={it.x + 40} y="96" width="16" height="12" rx="3" fill="#6b5a45" /></g>}
          {i === 1 && <circle cx={it.x + 48} cy="132" r="26" fill={it.c2} />}
          {i === 2 && <path d={`M${it.x + 24} 158l24-50 24 50z`} fill={it.c2} />}
          <Bar x={it.x + 8} y={184} w={60} o={0.8} h={6} /><Bar x={it.x + 8} y={198} w={34} c={L} h={6} />
          <rect x={it.x + 62} y="192" width="26" height="22" rx="11" fill={L} /><path d={`M${it.x + 71} 203h8M${it.x + 75} 199v8`} stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
      <rect x="60" y="244" width="336" height="30" rx="15" fill={`url(#${id}-p)`} /><Bar x={78} y={256} w={100} h={6} /><rect x="320" y="250" width="66" height="18" rx="9" fill={L} />
      <g transform="translate(350 170) rotate(8)">
        <path d="M0 30h100l-8 100H8z" fill={`url(#${id}-g)`} />
        <path d="M30 30c0-30 40-30 40 0" fill="none" stroke={SOFT} strokeWidth="6" strokeLinecap="round" />
        <circle cx="50" cy="80" r="14" fill={INK} opacity=".25" />
      </g>
      <g transform="translate(396 220) rotate(-10)"><rect width="64" height="30" rx="6" fill={SOFT} /><circle cx="10" cy="15" r="4" fill={INK} /><Bar x={22} y={11} w={32} c={INK} h={8} /></g>
      <Spark x={430} y={60} s={0.9} /><Spark x={26} y={310} s={0.6} c={P} />
    </Frame>
  );
}

function Portfolio() {
  const id = 'pf';
  return (
    <Frame id={id} label="Portfolio illustration">
      <rect x="40" y="38" width="300" height="236" rx="12" fill={PANEL} stroke={LINE} />
      <Dots x={58} y={56} />
      <rect x="58" y="76" width="130" height="92" rx="8" fill={`url(#${id}-p)`} /><circle cx="123" cy="122" r="26" fill="none" stroke={L} strokeWidth="3" />
      <rect x="198" y="76" width="126" height="42" rx="8" fill={L} /><path d="M208 108l26-22 22 16 26-20 30 26z" fill={INK} opacity=".35" />
      <rect x="198" y="126" width="60" height="42" rx="8" fill="#ffb4a2" /><rect x="264" y="126" width="60" height="42" rx="8" fill="#a2d2ff" />
      <rect x="58" y="178" width="84" height="80" rx="8" fill="#cdb4ff" /><rect x="150" y="178" width="174" height="80" rx="8" fill={INK} stroke={LINE} />
      <Bar x={164} y={194} w={100} h={9} /><Bar x={164} y={212} w={130} o={0.45} h={5} /><Bar x={164} y={224} w={110} o={0.45} h={5} /><rect x="164" y="238" width="62" height="14" rx="7" fill={L} />
      <g transform="translate(330 70) rotate(9)"><rect width="120" height="148" rx="6" fill={SOFT} /><rect x="10" y="10" width="100" height="108" rx="3" fill={`url(#${id}-g)`} /><circle cx="60" cy="58" r="22" fill={INK} opacity=".3" /><path d="M10 118l32-30 28 20 40-36v46z" fill={INK} opacity=".25" /><Bar x={30} y={130} w={60} c={INK} o={0.5} h={5} /></g>
      <g transform="translate(300 190) rotate(-8)"><rect width="110" height="92" rx="6" fill="#fff" opacity=".96" /><rect x="8" y="8" width="94" height="62" rx="3" fill={P} /><circle cx="36" cy="30" r="10" fill={L} /><path d="M8 70l30-24 22 14 24-20 18 14v18z" fill={INK} opacity=".3" /></g>
      <Spark x={440} y={50} s={1} /><Spark x={30} y={292} s={0.7} c={P} /><Cursor x={390} y={250} />
    </Frame>
  );
}

function Wordpress() {
  const id = 'wp';
  const line = (x: number, y: number, parts: [number, string][]) => { let cx = x; return parts.map(([w, c], i) => { const r = <rect key={`${y}-${i}`} x={cx} y={y} width={w} height="7" rx="3.5" fill={c} />; cx += w + 7; return r; }); };
  return (
    <Frame id={id} label="WordPress and custom builds illustration">
      <rect x="40" y="40" width="300" height="230" rx="12" fill={PANEL} stroke={LINE} />
      <Dots x={58} y={58} /><Bar x={140} y={55} w={60} o={0.3} h={6} />
      <rect x="40" y="74" width="54" height="196" fill={INK} opacity=".6" />
      {[90, 112, 134, 156].map((y, i) => <g key={y}><rect x="54" y={y} width="26" height="14" rx="4" fill={i === 1 ? L : LINE} /></g>)}
      {line(110, 92, [[30, P], [60, SOFT], [40, L]])}
      {line(126, 112, [[50, L], [30, SOFT], [64, '#ffb347']])}
      {line(126, 132, [[70, SOFT], [36, P]])}
      {line(110, 152, [[24, P]])}
      {line(110, 172, [[46, L], [28, SOFT], [80, '#7fdbff']])}
      {line(126, 192, [[60, SOFT], [30, P], [40, SOFT]])}
      {line(110, 212, [[24, P]])}
      <rect x="110" y="232" width="8" height="14" fill={L} />
      <g transform="translate(320 70)">
        <rect width="120" height="64" rx="12" fill={`url(#${id}-p)`} stroke="#b59bff" strokeWidth="1.5" />
        <text x="60" y="44" textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="34" fill="#fff" fontWeight="500">{'</>'}</text>
      </g>
      <g transform="translate(350 156)">
        <rect width="86" height="86" rx="14" fill={L} /><rect x="14" y="14" width="26" height="26" rx="6" fill={INK} /><rect x="46" y="14" width="26" height="26" rx="13" fill={INK} opacity=".6" /><rect x="14" y="46" width="26" height="26" rx="13" fill={INK} opacity=".6" /><rect x="46" y="46" width="26" height="26" rx="6" fill={INK} />
      </g>
      <g transform="translate(300 262)"><circle r="22" fill={PANEL} stroke={P} strokeWidth="2" /><path d="M-8-8l-8 8 8 8M8-8l8 8-8 8" stroke={L} strokeWidth="3" strokeLinecap="round" fill="none" /></g>
      <Spark x={450} y={40} s={0.8} /><Spark x={30} y={300} s={0.6} c={P} />
    </Frame>
  );
}

function Redesign() {
  const id = 'rd';
  return (
    <Frame id={id} label="Website redesign before and after illustration">
      <g transform="translate(26 62) rotate(-4)">
        <rect width="190" height="190" rx="10" fill="#242530" stroke={LINE} />
        <rect width="190" height="20" rx="10" fill="#2e2f3c" />
        <rect x="12" y="34" width="166" height="30" fill="#4a4a58" /><Bar x={16} y={40} w={90} c="#8d8da0" h={6} /><Bar x={16} y={52} w={60} c="#8d8da0" h={6} />
        {[0, 1, 2, 3].map(i => <rect key={i} x={12 + (i % 2) * 85} y={76 + Math.floor(i / 2) * 50} width="80" height="44" fill={['#6a5d8a', '#5d7a8a', '#8a6a5d', '#5d8a6a'][i]} opacity=".6" />)}
        <Bar x={12} y={176} w={50} c="#8d8da0" h={5} />
        <text x="95" y="-8" textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="11" fill="#8d8da0" letterSpacing="2">BEFORE</text>
      </g>
      <path d="M226 160h52" stroke={L} strokeWidth="3" strokeLinecap="round" strokeDasharray="2 7" /><path d="M270 148l16 12-16 12" stroke={L} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <g transform="translate(278 40)">
        <rect width="190" height="230" rx="12" fill={PANEL} stroke={L} strokeWidth="1.5" />
        <Dots x={18} y={16} /><Bar x={110} y={13} w={20} o={0.35} h={5} /><Bar x={140} y={13} w={20} o={0.35} h={5} />
        <rect x="14" y="34" width="162" height="76" rx="8" fill={`url(#${id}-p)`} />
        <Bar x={26} y={50} w={96} h={11} /><Bar x={26} y={67} w={64} h={11} /><rect x="26" y="88" width="56" height="14" rx="7" fill={L} />
        <circle cx="146" cy="72" r="22" fill={`url(#${id}-g)`} />
        {[0, 1, 2].map(i => <g key={i}><rect x={14 + i * 56} y="122" width="50" height="46" rx="8" fill={INK} stroke={LINE} /><circle cx={28 + i * 56} cy="138" r="6" fill={i === 1 ? L : P} /><Bar x={22 + i * 56} y={152} w={34} o={0.5} h={5} /></g>)}
        <rect x="14" y="180" width="162" height="34" rx="8" fill={INK} stroke={LINE} /><Bar x={26} y={192} w={80} o={0.7} h={6} /><Bar x={26} y={203} w={50} o={0.35} h={4} />
        <text x="95" y="-6" textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="11" fill={L} letterSpacing="2">AFTER</text>
      </g>
      <Spark x={450} y={30} s={1.1} /><Spark x={250} y={300} s={0.7} c={P} /><Spark x={462} y={290} s={0.5} />
    </Frame>
  );
}

export function ServiceIllo({ kind }: { kind: Service['illo'] }) {
  switch (kind) {
    case 'business': return <Business />;
    case 'landing': return <Landing />;
    case 'store': return <Store />;
    case 'portfolio': return <Portfolio />;
    case 'wordpress': return <Wordpress />;
    case 'redesign': return <Redesign />;
  }
}

/* About — designer at the desk */
export function AboutIllo() {
  const id = 'ab';
  return (
    <svg viewBox="0 0 480 520" role="img" aria-label="Illustration of a designer working at a laptop" className="illo">
      <Defs id={id} />
      <rect width="480" height="520" rx="24" fill="#101118" />
      <circle cx="240" cy="230" r="190" fill={`url(#${id}-glow)`} />
      <circle cx="240" cy="240" r="170" fill="none" stroke={LINE} strokeDasharray="3 8" />
      <circle cx="240" cy="240" r="120" fill="none" stroke={P} opacity=".35" />
      {/* wall frames */}
      <rect x="40" y="46" width="90" height="116" rx="6" fill={PANEL} stroke={LINE} /><rect x="50" y="56" width="70" height="70" rx="3" fill={`url(#${id}-g)`} /><Bar x={50} y={138} w={50} o={0.5} h={5} />
      <rect x="352" y="60" width="90" height="70" rx="6" fill={PANEL} stroke={LINE} /><circle cx="397" cy="95" r="20" fill="none" stroke={L} strokeWidth="3" /><path d="M376 112l20-24 14 14 12-12" stroke={P} strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* desk */}
      <rect x="30" y="396" width="420" height="16" rx="8" fill="#2a2d3d" />
      <rect x="70" y="412" width="12" height="90" fill="#22242f" /><rect x="398" y="412" width="12" height="90" fill="#22242f" />
      {/* laptop */}
      <path d="M130 396l14-130h192l14 130z" fill="#1c1e28" stroke="#3a3d50" strokeWidth="2" />
      <rect x="152" y="282" width="176" height="100" rx="6" fill={INK} />
      <rect x="160" y="290" width="86" height="50" rx="4" fill={`url(#${id}-p)`} /><Bar x={168} y={300} w={50} h={6} /><Bar x={168} y={312} w={36} h={6} /><rect x="168" y="324" width="30" height="8" rx="4" fill={L} />
      <rect x="254" y="290" width="66" height="22" rx="4" fill={PANEL} stroke={LINE} /><rect x="254" y="318" width="66" height="22" rx="4" fill={PANEL} stroke={LINE} />
      <Bar x={160} y={350} w={150} o={0.3} h={5} /><Bar x={160} y={362} w={110} o={0.3} h={5} />
      <rect x="120" y="396" width="240" height="8" rx="4" fill="#3a3d50" />
      {/* person */}
      <g>
        <path d="M150 396c-4-50 8-96 52-110h76c44 14 56 60 52 110z" fill="#2c2f44" />
        <path d="M210 286l30 40 30-40z" fill="#e9e8e3" opacity=".9" />
        <rect x="224" y="236" width="32" height="44" rx="14" fill="#c98f6a" />
        <circle cx="240" cy="214" r="42" fill="#d9a07a" />
        <path d="M196 208c0-34 22-52 46-52 28 0 48 20 44 52-10-16-26-24-44-24s-34 8-46 24z" fill="#17181f" />
        <path d="M204 188c10-22 56-30 76-4" stroke="#17181f" strokeWidth="14" strokeLinecap="round" fill="none" />
        <rect x="204" y="206" width="30" height="24" rx="10" fill="none" stroke={L} strokeWidth="3" /><rect x="246" y="206" width="30" height="24" rx="10" fill="none" stroke={L} strokeWidth="3" /><path d="M234 216h12" stroke={L} strokeWidth="3" />
        <path d="M226 240q14 12 28 0" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
      {/* headphones */}
      <path d="M196 214c-6-60 94-60 88 0" fill="none" stroke={L} strokeWidth="7" strokeLinecap="round" /><rect x="186" y="208" width="14" height="32" rx="7" fill={L} /><rect x="280" y="208" width="14" height="32" rx="7" fill={L} />
      {/* props */}
      <g transform="translate(396 336)"><rect width="34" height="40" rx="6" fill={SOFT} /><path d="M34 10c14 0 14 22 0 22" fill="none" stroke={SOFT} strokeWidth="5" /><path d="M10-6c-6-8 6-10 0-18M22-6c-6-8 6-10 0-18" stroke={P} strokeWidth="3" fill="none" strokeLinecap="round" /></g>
      <g transform="translate(60 340)"><rect x="12" y="30" width="36" height="26" rx="6" fill="#6f4e37" /><path d="M30 30c-22-8-26-34-14-46 10 14 16 22 14 46zM30 30c22-8 26-34 14-46-10 14-16 22-14 46z" fill="#4fd18b" /><path d="M30 30c-4-14 0-30 0-38" stroke="#2a9d62" strokeWidth="3" fill="none" /></g>
      <Spark x={80} y={250} s={0.9} /><Spark x={420} y={220} s={1.1} c={P} /><Spark x={430} y={300} s={0.6} />
      <g transform="translate(300 120) rotate(8)"><rect width="110" height="36" rx="18" fill={L} /><text x="55" y="23" textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="11" fill={INK} fontWeight="500" letterSpacing="1">HELLO, I&apos;M CLINT</text></g>
    </svg>
  );
}

/* Process step illustrations */
export function StepIllo({ n }: { n: 1 | 2 | 3 | 4 }) {
  const id = `st${n}`;
  return (
    <svg viewBox="0 0 320 220" role="img" aria-label={`Process step ${n} illustration`} className="illo">
      <Defs id={id} />
      <rect width="320" height="220" rx="16" fill="#101118" />
      <circle cx="160" cy="110" r="120" fill={`url(#${id}-glow)`} />
      {n === 1 && <g>
        <rect x="30" y="34" width="86" height="70" rx="6" fill="#ffe66d" transform="rotate(-6 70 70)" /><Bar x={42} y={52} w={56} c={INK} o={0.6} h={5} /><Bar x={42} y={66} w={44} c={INK} o={0.4} h={5} />
        <rect x="128" y="22" width="80" height="66" rx="6" fill={L} transform="rotate(5 168 55)" /><Bar x={140} y={40} w={52} c={INK} o={0.6} h={5} /><Bar x={140} y={54} w={36} c={INK} o={0.4} h={5} />
        <rect x="50" y="118" width="90" height="66" rx="6" fill="#cdb4ff" transform="rotate(3 95 150)" /><Bar x={62} y={136} w={56} c={INK} o={0.6} h={5} />
        <circle cx="228" cy="104" r="46" fill="#171921" stroke={SOFT} strokeWidth="8" /><circle cx="228" cy="104" r="36" fill={P} opacity=".25" /><path d="M262 138l36 38" stroke={SOFT} strokeWidth="12" strokeLinecap="round" />
        <path d="M212 96l12 14 20-26" stroke={L} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>}
      {n === 2 && <g>
        <rect x="28" y="28" width="150" height="110" rx="10" fill={PANEL} stroke={LINE} />
        <path d="M44 120C70 40 110 140 162 52" fill="none" stroke={L} strokeWidth="4" strokeLinecap="round" />
        {[[44, 120], [162, 52]].map(([x, y], i) => <rect key={i} x={x - 6} y={y - 6} width="12" height="12" fill="#fff" stroke={P} strokeWidth="2" />)}
        {[[78, 78], [128, 98]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" fill={P} />)}
        <path d="M44 120L78 78M162 52L128 98" stroke={P} strokeWidth="1.5" />
        <g transform="translate(206 40)"><path d="M0 100l12-70 36 10-8 70z" fill={`url(#${id}-g)`} transform="rotate(14 20 60)" /><path d="M-2 106l6-22 14 4z" fill={SOFT} transform="rotate(14 20 60)" /></g>
        {[['#ff6b6b', 40], ['#ffd166', 70], [L, 100], [P, 130]].map(([c, x], i) => <circle key={i} cx={Number(x)} cy="172" r="14" fill={String(c)} />)}
        <rect x="196" y="156" width="96" height="30" rx="8" fill={PANEL} stroke={LINE} /><Bar x={206} y={168} w={60} o={0.6} h={6} />
      </g>}
      {n === 3 && <g>
        <rect x="30" y="30" width="190" height="130" rx="10" fill={PANEL} stroke={LINE} />
        <Dots x={46} y={46} />
        {[[46, 70, [30, 60, 40], [P, SOFT, L]], [60, 90, [50, 30, 64], [L, SOFT, '#ffb347']], [60, 110, [70, 36], [SOFT, P]], [46, 130, [26], [P]]].map(([x, y, ws, cs], i) => {
          let cx = Number(x); return (ws as number[]).map((w, j) => { const r = <rect key={`${i}-${j}`} x={cx} y={Number(y)} width={w} height="7" rx="3.5" fill={(cs as string[])[j]} />; cx += w + 7; return r; });
        })}
        <g transform="translate(250 96)"><circle r="40" fill={PANEL} stroke={L} strokeWidth="3" /><circle r="14" fill="none" stroke={SOFT} strokeWidth="5" />{[...Array(8)].map((_, i) => <rect key={i} x="-5" y="-40" width="10" height="14" rx="3" fill={SOFT} transform={`rotate(${i * 45})`} />)}<circle r="5" fill={P} /></g>
        <rect x="50" y="176" width="190" height="14" rx="7" fill={LINE} /><rect x="50" y="176" width="130" height="14" rx="7" fill={`url(#${id}-g)`} />
      </g>}
      {n === 4 && <g>
        {[...Array(18)].map((_, i) => <circle key={i} cx={(i * 53) % 320} cy={(i * 37) % 220} r={i % 3 === 0 ? 2 : 1.2} fill="#dfe3ff" opacity=".6" />)}
        <g transform="translate(160 20) rotate(24)">
          <path d="M0 0c24 18 34 54 30 100h-60c-4-46 6-82 30-100z" fill={SOFT} /><path d="M0 0c24 18 34 54 30 100h-30z" fill="#cfcfd8" />
          <circle cx="0" cy="44" r="14" fill={`url(#${id}-p)`} stroke={L} strokeWidth="3" />
          <path d="M-30 100l-22 30 22-8zM30 100l22 30-22-8z" fill={L} />
          <path d="M-12 100h24l-12 56z" fill="#ffb347" /><path d="M-6 100h12l-6 34z" fill="#fff3b0" />
        </g>
        <path d="M70 200c40-10 60-50 76-90" stroke={L} strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" fill="none" />
        <Spark x={260} y={50} s={0.9} /><Spark x={50} y={60} s={0.7} c={P} />
        <ellipse cx="100" cy="206" rx="70" ry="10" fill={P} opacity=".25" />
      </g>}
    </svg>
  );
}
