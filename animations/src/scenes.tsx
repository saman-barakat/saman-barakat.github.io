import { interpolate, useCurrentFrame } from 'remotion';
import { Draw, Packet, Panel, Returning, Stage, ease, pulse, shown } from './kit';

const CYAN = '#22d3ee';
const SKY = '#38bdf8';

/** Each dependency is drawn between two parameters, then its rule appears in IDL. */
export const IdlToolSuite = () => {
  const frame = useCurrentFrame();
  const params = ['query', 'type', 'minPrice', 'maxPrice', 'sort'];
  const touched = [pulse(frame, 16), pulse(frame, 16) + pulse(frame, 84), pulse(frame, 50), pulse(frame, 50), pulse(frame, 84)];
  return (
    <Stage>
      <g fontSize={15}>
        <Panel x={70} y={80} w={300} h={290} />
        <rect x="70" y="80" width="300" height="38" rx="14" fill="#132b4d" />
        {[94, 112, 130].map((x) => <circle key={x} cx={x} cy={99} r={5} fill="#334155" />)}
        <text x="95" y="150" fill={CYAN}>GET</text><text x="135" y="150" fill="#cbd5e1">/search</text>
        {params.map((name, i) => <text key={name} x={95} y={190 + i * 35} fill={touched[i] > 0.3 ? '#e2e8f0' : '#94a3b8'}>{name}</text>)}
        <Draw d="M346 185 C420 185 420 220 346 220" at={18} opacity={0.8} />
        <Draw d="M346 255 C430 255 430 290 346 290" at={52} opacity={0.8} />
        <path d="M346 220 C460 220 460 325 346 325" fill="none" stroke={CYAN} strokeWidth={2} strokeDasharray="5 6" strokeDashoffset={-11 * 4 * ease(frame, 86, 130)} opacity={0.8 * shown(frame, 86, 16)} />
        {params.map((name, i) => <circle key={name} cx={340} cy={185 + i * 35} r={6 + touched[i] * 4} fill={touched[i] > 0.3 ? CYAN : SKY} />)}
        <Panel x={470} y={110} w={260} h={230} />
        <text x="495" y="150" fill="#64748b">// IDL</text>
        <g fill="#e2e8f0">
          <Returning at={30} rise={8}><text x="495" y="185"><tspan fill={CYAN}>Or</tspan>(query, type);</text></Returning>
          <Returning at={64} rise={8}><text x="495" y="220">minPrice <tspan fill={CYAN}>&lt;=</tspan> maxPrice;</text></Returning>
          <Returning at={98} rise={8}><text x="495" y="255"><tspan fill={CYAN}>IF</tspan> sort <tspan fill={CYAN}>THEN</tspan></text><text x="515" y="285">query;</text></Returning>
        </g>
        <g opacity={shown(frame, 116, 8)} style={{ transformOrigin: '530px 315px', scale: String(1 + pulse(frame, 118, 18) * 0.16) }}>
          <rect x="495" y="305" width="70" height="20" rx="10" fill="#0e7490" opacity={0.5} /><text x="507" y="320" fontSize={12} fill="#a5f3fc">valid ✓</text>
        </g>
      </g>
    </Stage>
  );
};

/** Documents are read, matched in embedding space, and turned into an answer. */
export const FutureRag = () => {
  const frame = useCurrentFrame();
  const dots = [[290, 160, 5], [330, 150, 4], [360, 175, 5], [300, 205, 4], [345, 215, 5], [285, 245, 4], [365, 245, 4]];
  const write = (at: number) => (frame < at ? 1 - ease(frame, 2, 12) : 1);
  const width = (full: number, at: number) => (frame < at ? full : full * ease(frame, at, at + 12));
  return (
    <Stage>
      <rect x="60" y="140" width="110" height="140" rx="10" fill="#0f2240" stroke="#1e3a5f" />
      <rect x="75" y="125" width="110" height="140" rx="10" fill="#122a4a" stroke="#1e3a5f" />
      {[76, 60, 70, 50, 66].map((w, i) => (
        <g key={i}><rect x={92} y={150 + i * 18} width={w} height={7} rx={3} fill="#1e3a5f" /><rect x={92} y={150 + i * 18} width={w} height={7} rx={3} fill={CYAN} opacity={pulse(frame, 10 + i * 5, 18) * 0.9} /></g>
      ))}
      <g fill="none" stroke={CYAN} strokeWidth={2} opacity={0.7}><path d="M200 200 H250" /><path d="M400 200 H450" /><path d="M590 200 H630" /></g>
      <Packet path={[[190, 200], [252, 200]]} at={34} /><Packet path={[[398, 200], [452, 200]]} at={78} /><Packet path={[[588, 200], [632, 200]]} at={102} length={14} />
      <Panel x={255} y={120} w={140} h={160} r={12} />
      {dots.map(([x, y, r], i) => {
        const near = i === 1 || i === 3 || i === 4 || i === 2;
        return <g key={i}>{near && <path d={`M325 185 L${x} ${y}`} stroke={CYAN} strokeWidth={1.5} opacity={pulse(frame, 58, 34) * 0.8} />}<circle cx={x} cy={y} r={r + pulse(frame, 44 + i * 3, 16) * 3 + (near ? pulse(frame, 58, 34) * 2 : 0)} fill={SKY} opacity={i % 2 || i === 6 ? 0.6 : 1} /></g>;
      })}
      <circle cx="325" cy="185" r="6" fill={CYAN} />
      <circle cx="325" cy="185" r={32 + pulse(frame, 56, 36) * 9} fill="none" stroke={CYAN} strokeDasharray="4 5" strokeDashoffset={-9 * 5 * ease(frame, 40, 100)} />
      <rect x="455" y="140" width="130" height="120" rx="60" fill={CYAN} opacity={pulse(frame, 92, 26) * 0.35} style={{ transformOrigin: '520px 200px', scale: String(1 + pulse(frame, 92, 26) * 0.14) }} />
      <rect x="455" y="140" width="130" height="120" rx="60" fill="#0e3a52" stroke={CYAN} strokeWidth={2} />
      <text x="520" y="207" textAnchor="middle" fontSize={18} fill="#a5f3fc">LLM</text>
      <Panel x={635} y={150} w={120} h={100} r={12} />
      {[86, 70, 80].map((w, i) => <rect key={i} x={652} y={172 + i * 18} width={width(w, 110 + i * 6)} height={7} rx={3} fill="#cbd5e1" opacity={write(110 + i * 6)} />)}
      <rect x="652" y="226" width={width(40, 128)} height="7" rx="3" fill={CYAN} opacity={write(128)} />
      <g fontSize={13} fill="#64748b" textAnchor="middle"><text x="125" y="320">documents</text><text x="325" y="320">embeddings</text><text x="520" y="320">generation</text><text x="695" y="320">answer</text></g>
    </Stage>
  );
};

/** The dependency in the specification becomes a check in the generated code. */
export const IdlGen = () => {
  const frame = useCurrentFrame();
  const code: [number, number, string, string][] = [[512, 175, 'validate(req) {', '#cbd5e1'], [528, 200, 'if (!(a || b))', '#94a3b8'], [544, 225, 'throw new', '#94a3b8'], [560, 250, 'DependencyErr();', '#f1f5f9'], [512, 275, '}', '#cbd5e1']];
  return (
    <Stage>
      <g fontSize={14}>
        <Panel x={70} y={100} w={230} h={250} />
        <text x="92" y="135" fill={CYAN}>openapi.yaml</text>
        <rect x="116" y="258" width="166" height="52" rx="8" fill={SKY} opacity={pulse(frame, 12, 34) * 0.28} />
        <g fill="#94a3b8"><text x="92" y="170">paths:</text><text x="108" y="195">/search:</text><text x="124" y="220">get:</text><text x="140" y="245">parameters:</text><text x="124" y="275" fill={SKY}>x-dependencies:</text><text x="140" y="300" fill="#e2e8f0">- Or(a, b)</text></g>
        <path d="M320 225 H460" stroke={CYAN} strokeWidth={2.5} /><path d="M450 213 L466 225 L450 237" fill="none" stroke={CYAN} strokeWidth={2.5} />
        <Packet path={[[262, 295], [320, 295], [290, 225], [338, 225]]} at={32} />
        <g style={{ transformOrigin: '390px 225px', scale: String(1 + pulse(frame, 48, 20) * 0.12) }}>
          <rect x="335" y="200" width="110" height="50" rx="25" fill="#0e3a52" stroke={CYAN} strokeWidth={1 + pulse(frame, 48, 20) * 2} /><text x="390" y="230" textAnchor="middle" fill="#a5f3fc">IDLGen</text>
        </g>
        <Packet path={[[446, 225], [492, 225]]} at={62} length={12} />
        <Panel x={490} y={80} w={250} h={290} />
        <text x="512" y="115" fill={CYAN}>SearchController</text>
        <Returning at={72} rise={6}><text x="512" y="150" fill={SKY}>@Valid</text></Returning>
        {code.map(([x, y, text, color], i) => <Returning key={y} at={79 + i * 8} rise={6}><text x={x} y={y} fill={color}>{text}</text></Returning>)}
        {[160, 110, 140].map((w, i) => <Returning key={w} at={118 + i * 4}><rect x={512} y={300 + i * 20} width={w} height={8} rx={4} fill="#1e3a5f" /></Returning>)}
      </g>
    </Stage>
  );
};

/** Rules are typed, play is pressed, results arrive. */
export const IdlPlayground = () => {
  const frame = useCurrentFrame();
  const lines: { y: number; at: number; parts: [string, string][] }[] = [
    { y: 145, at: 14, parts: [['ZeroOrOne', CYAN], ['(a, b);', '#e2e8f0']] },
    { y: 175, at: 38, parts: [['AllOrNone', CYAN], ['(c, d);', '#e2e8f0']] },
    { y: 205, at: 62, parts: [['e ', '#e2e8f0'], ['>', CYAN], [' f;', '#e2e8f0']] },
  ];
  const pressed = pulse(frame, 82, 14);
  const cursor = frame < 8 || frame >= 76 ? { x: 125, y: 221 } : (() => {
    const line = [...lines].reverse().find((l) => frame >= l.at) ?? lines[0];
    const typed = Math.max(0, Math.min(line.parts.map(([s]) => s).join('').length, Math.floor((frame - line.at) * 0.8)));
    return { x: 127 + typed * 8.4, y: line.y - 14 };
  })();
  return (
    <Stage>
      <Panel x={80} y={60} w={640} h={330} r={16} />
      <rect x="80" y="60" width="640" height="44" rx="16" fill="#132b4d" /><rect x="80" y="88" width="640" height="16" fill="#132b4d" />
      {[106, 126, 146].map((x) => <circle key={x} cx={x} cy={82} r={6} fill="#334155" />)}
      <rect x="250" y="71" width="300" height="22" rx="11" fill="#0b1b33" /><text x="400" y="87" textAnchor="middle" fontSize={12} fill="#64748b">idl playground</text>
      <line x1="400" y1="104" x2="400" y2="390" stroke="#1e3a5f" />
      <g fontSize={14}>
        <g fill="#475569">{[1, 2, 3, 4].map((n) => <text key={n} x={100} y={115 + n * 30}>{n}</text>)}</g>
        {lines.map((line) => {
          let left = frame < line.at ? Infinity : Math.floor((frame - line.at) * 0.8);
          return (
            <text key={line.y} x={125} y={line.y} opacity={frame < line.at ? 1 - ease(frame, 2, 10) : 1}>
              {line.parts.map(([text, color], i) => { const part = text.slice(0, Math.max(0, left)); left -= text.length; return <tspan key={i} fill={color}>{part}</tspan>; })}
            </text>
          );
        })}
        <rect x={cursor.x} y={cursor.y} width="2" height="18" fill={CYAN} />
        <text x="425" y="145" fill="#64748b">result</text>
        <Returning at={96} rise={8}><text x="425" y="180" fill="#a5f3fc">✓ consistent</text></Returning>
        <Returning at={106} rise={8}><text x="425" y="210" fill="#cbd5e1">dead params: none</text></Returning>
        <Returning at={116} rise={8}><text x="425" y="240" fill="#cbd5e1">valid requests: 12</text></Returning>
      </g>
      <circle cx="660" cy="330" r={30 + ease(frame, 86, 108) * 26} fill="none" stroke={CYAN} strokeWidth={2} opacity={frame < 86 ? 0 : 1 - ease(frame, 86, 108)} />
      <g style={{ transformOrigin: '660px 330px', scale: String(1 - pressed * 0.14) }}><circle cx="660" cy="330" r="30" fill="#0891b2" /><path d="M652 316 L674 330 L652 344 Z" fill="#ecfeff" /></g>
    </Stage>
  );
};

/** The solver queries each parameter, then reports its analysis operations. */
export const IdlReasoner = () => {
  const frame = useCurrentFrame();
  const nodes: [string, number, number, number][] = [['p1', 200, 140, 14], ['p2', 200, 310, 26], ['p3', 540, 130, 46], ['p4', 540, 225, 58], ['p5', 540, 320, 70]];
  return (
    <Stage>
      <g stroke="#1e4a6e" strokeWidth={2} fill="none"><path d="M200 140 L360 220 L200 310" /><path d="M360 220 L540 130" /><path d="M360 220 L540 225" /><path d="M360 220 L540 320" /></g>
      <path d="M540 130 L540 225" strokeDasharray="5 6" strokeDashoffset={-11 * 4 * ease(frame, 60, 130)} stroke={CYAN} strokeWidth={2 + pulse(frame, 72, 26) * 2} />
      {nodes.map(([name, x, y, at]) => <Packet key={name} path={x < 360 ? [[x, y], [360, 220]] : [[360, 220], [x, y]]} at={at} length={20} />)}
      {nodes.map(([name, x, y, at]) => {
        const hit = pulse(frame, x < 360 ? at - 4 : at + 16, 20);
        const quiet = name === 'p5';
        return (
          <g key={name}>
            <circle cx={x} cy={y} r={26 + hit * 4} fill="#0f2240" stroke={quiet ? '#475569' : SKY} strokeWidth={2 + hit * 2} />
            <text x={x} y={y + 5} textAnchor="middle" fontSize={14} fill={quiet ? '#64748b' : '#cbd5e1'}>{name}</text>
          </g>
        );
      })}
      <circle cx="360" cy="220" r={40 + ease(frame, 42, 72) * 30} fill="none" stroke={CYAN} strokeWidth={2} opacity={frame < 42 ? 0 : 0.7 * (1 - ease(frame, 42, 72))} />
      <circle cx="360" cy="220" r={40 + pulse(frame, 38, 24) * 4} fill="#0e3a52" stroke={CYAN} strokeWidth={2.5} />
      <text x="360" y="226" textAnchor="middle" fontSize={16} fill="#a5f3fc">CSP</text>
      <g fontSize={13}>
        <Panel x={610} y={150} w={140} h={150} r={12} />
        <text x="628" y="182" fill="#64748b">operations</text>
        {['isConsistent', 'isDeadParam', 'validRequest'].map((op, i) => <Returning key={op} at={84 + i * 9} rise={6}><text x={628} y={212 + i * 26} fill="#e2e8f0">{op}</text></Returning>)}
        <Returning at={114} rise={6}><text x="628" y="290" fill={CYAN}>✓ 0 errors</text></Returning>
      </g>
    </Stage>
  );
};

/** Two valid requests reach the service; the one that breaks a dependency is turned away. */
export const ApiGateway = () => {
  const frame = useCurrentFrame();
  const requests: [number, string, [number, number][], number][] = [
    [110, 'GET ?a=1&b=2', [[210, 132], [260, 132], [270, 225], [310, 225]], 14],
    [203, 'GET ?a=1', [[210, 225], [310, 225]], 46],
    [296, 'GET ?c=5', [[210, 318], [260, 318], [270, 225], [310, 225]], 78],
  ];
  const ok = pulse(frame, 46, 20) + pulse(frame, 78, 20);
  const rejected = pulse(frame, 112, 24);
  return (
    <Stage>
      <g fontSize={13}>
        {requests.map(([y, label, , at]) => <g key={y}><Panel x={60} y={y} w={150} h={44} r={10} /><rect x={60} y={y} width={150} height={44} rx={10} fill="none" stroke={SKY} strokeWidth={2} opacity={pulse(frame, at - 6, 22)} /><text x={80} y={y + 27} fill="#cbd5e1">{label}</text></g>)}
        <g fill="none" stroke={SKY} strokeWidth={2}><path d="M210 132 C260 132 270 225 310 225" /><path d="M210 225 H310" /><path d="M210 318 C260 318 270 225 310 225" /></g>
        <path d="M490 200 H600" stroke={CYAN} strokeWidth={2.5} /><path d="M490 260 C540 260 540 340 590 340" stroke="#f87171" strokeWidth={2} fill="none" strokeDasharray="5 6" />
        {requests.map(([y, , path, at]) => <Packet key={y} path={path} at={at} length={16} color={SKY} />)}
        <Packet path={[[490, 200], [600, 200]]} at={34} length={16} /><Packet path={[[490, 200], [600, 200]]} at={66} length={16} />
        <Packet path={[[490, 260], [540, 260], [540, 340], [590, 340]]} at={98} length={18} color="#f87171" />
        <rect x="310" y="130" width="180" height="190" rx="16" fill="#0e3a52" stroke={CYAN} strokeWidth={2} />
        <text x="400" y="190" textAnchor="middle" fill="#a5f3fc" fontSize={16}>API Gateway</text><text x="400" y="220" textAnchor="middle" fill="#67e8f9">IDL filter</text>
        {[80, 60].map((w, i) => {
          const check = [28, 60, 92].reduce((sum, at) => sum + pulse(frame, at + i * 2, 12), 0);
          return <rect key={w} x={350} y={245 + i * 17} width={w} height={6} rx={3} fill={frame > 90 && frame < 108 ? '#f87171' : CYAN} opacity={interpolate(check, [0, 1], [0.5, 1], { extrapolateRight: 'clamp' })} />;
        })}
        <rect x="600" y="160" width="140" height="80" rx="12" fill="#0f2240" stroke={ok > 0.1 ? CYAN : '#1e3a5f'} strokeWidth={1 + ok * 2} /><text x="670" y="195" textAnchor="middle" fill="#cbd5e1">service</text><text x="670" y="220" textAnchor="middle" fill={CYAN}>200 OK</text>
        <rect x="595" y="320" width="150" height="44" rx="10" fill="#2a1520" stroke={rejected > 0.1 ? '#f87171' : '#7f1d1d'} strokeWidth={1 + rejected * 2} /><text x="670" y="347" textAnchor="middle" fill="#fca5a5">400 dependency</text>
      </g>
    </Stage>
  );
};
