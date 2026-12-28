import s from "./RuleArt.module.css";

// One small animated drawing per rule. The styles show the finished drawing; the animation only builds it up.
const at = (sec) => ({ animationDelay: `${sec}s` });
const GREEN = "#059669", ORANGE = "#ea580c";

function Candle({ x, top, bottom, open, close, className, style }) {
  const up = close < open;
  return (
    <g className={className} style={style} fill={up ? GREEN : ORANGE} stroke={up ? GREEN : ORANGE}>
      <path d={`M${x} ${top}V${bottom}`} strokeWidth="3" /><rect x={x - 8} y={Math.min(open, close)} width="16" height={Math.abs(close - open)} rx="2" stroke="none" />
    </g>
  );
}
const Tick = ({ x, y, delay }) => <g className={s.pop} style={at(delay)}><circle cx={x} cy={y} r="13" fill={GREEN} /><path d={`M${x - 6} ${y}l4 5 8-9`} fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></g>;

const Levels = () => <>
  <g className={s.show}><rect x="16" y="26" width="268" height="20" rx="4" fill="#fdba74" /><text x="24" y="19">Resistance</text></g>
  <g className={s.show} style={at(0.4)}><rect x="16" y="116" width="268" height="20" rx="4" fill="#6ee7b7" /><text x="24" y="153">Support</text></g>
  <path className={`${s.line} ${s.draw}`} style={at(0.9)} pathLength="1" d="M20 84L58 122L112 40L166 120L218 42L262 88" />
  {[[58, 122, 1.2], [112, 40, 1.6], [166, 120, 2], [218, 42, 2.4]].map(([x, y, d]) => <circle key={x} className={s.pop} style={at(d)} cx={x} cy={y} r="6" fill="#fff" stroke="#000" strokeWidth="3" />)}
</>;

const Close = () => <>
  <Candle x={60} top={74} bottom={124} open={114} close={84} /><Candle x={95} top={58} bottom={100} open={66} close={92} /><Candle x={130} top={46} bottom={96} open={88} close={56} />
  <g className={s.live}><Candle x={172} top={26} bottom={80} open={72} close={32} /></g>
  <rect x="60" y="138" width="150" height="8" rx="4" fill="#fff" /><rect className={s.timer} x="60" y="138" width="150" height="8" rx="4" fill="#000" />
  <g className={s.after}><circle cx="235" cy="52" r="17" fill={GREEN} /><path d="M227 52l6 7 11-13" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /><text x="235" y="90" textAnchor="middle">Closed</text></g>
</>;

const Stop = () => <>
  <g className={s.show}><path d="M16 122H284" stroke={ORANGE} strokeWidth="3" strokeDasharray="7 6" /><rect x="16" y="128" width="96" height="24" rx="6" fill={ORANGE} /><text x="64" y="145" textAnchor="middle" fill="#fff">1. Stop loss</text></g>
  <g className={s.show} style={at(1)}><path d="M16 84H284" stroke="#000" strokeWidth="3" /><rect x="16" y="54" width="70" height="24" rx="6" fill="#000" /><text x="51" y="71" textAnchor="middle" fill="#fff">2. Entry</text></g>
  <path className={`${s.line} ${s.draw}`} style={{ ...at(1.9), stroke: GREEN }} pathLength="1" d="M112 84L136 104L160 72L186 88L218 46L240 58L276 20" />
</>;

const OnePercent = () => <>
  {Array.from({ length: 100 }, (_, i) => i !== 47 && <circle key={i} cx={30 + (i % 20) * 12.6} cy={70 + Math.floor(i / 20) * 17} r="4.6" fill="#c4b5fd" />)}
  <g className={s.lift}><circle cx={30 + 7 * 12.6} cy="104" r="7" fill={ORANGE} /></g>
  <g className={s.show} style={at(1)}><rect x="142" y="18" width="122" height="30" rx="8" fill="#000" /><text x="203" y="38" textAnchor="middle" fill="#fff" fontSize="15">Only 1 of 100</text></g>
</>;

const Reward = () => <>
  <rect className={s.down} style={at(0.6)} x="60" y="104" width="150" height="34" rx="4" fill="#fdba74" />
  <rect className={s.up} style={at(1.3)} x="60" y="36" width="150" height="68" rx="4" fill="#6ee7b7" />
  <path className={s.show} d="M44 104H226" stroke="#000" strokeWidth="3" />
  <path className={`${s.line} ${s.draw}`} style={at(2)} pathLength="1" d="M66 104L90 122L122 78L146 92L202 40" />
  <g className={s.show} style={at(0.6)}><text x="234" y="126">Risk 1</text></g><g className={s.show} style={at(1.3)}><text x="222" y="74">Reward 2</text></g>
</>;

const TwoLosses = () => <>
  {[[62, 0], [122, 0.9]].map(([x, d], i) => <g key={x} className={s.pop} style={at(d)}><rect x={x - 25} y="48" width="50" height="64" rx="10" fill="#fff" /><path d={`M${x - 9} 62l18 18M${x + 9} 62l-18 18`} stroke={ORANGE} strokeWidth="5" strokeLinecap="round" /><text x={x} y="102" textAnchor="middle">Loss {i + 1}</text></g>)}
  <g className={s.show} style={at(1.8)}><path className={s.shackle} d="M200 70V54a21 21 0 0 1 42 0v16" fill="none" stroke="#000" strokeWidth="8" /><rect x="186" y="70" width="70" height="52" rx="10" fill="#000" /><circle cx="221" cy="92" r="6" fill="#ffd60a" /><path d="M221 94v12" stroke="#ffd60a" strokeWidth="5" strokeLinecap="round" /><text x="221" y="142" textAnchor="middle">Stop for today</text></g>
</>;

const News = () => <>
  <g className={s.show}><rect x="104" y="14" width="92" height="118" rx="8" fill="#fdba74" /><text x="150" y="33" textAnchor="middle">News time</text></g>
  <path className={`${s.line} ${s.slow}`} style={at(0.5)} pathLength="1" d="M16 92L34 84L52 94L70 86L88 92L106 88L116 48L126 122L138 44L150 118L162 52L174 112L188 70L204 80L222 70L240 76L258 62L284 54" />
  <g className={s.show} style={at(0.5)}><text x="54" y="152" textAnchor="middle">Wait</text></g><g className={s.show} style={at(1.5)}><text x="150" y="152" textAnchor="middle">Stay out</text></g><g className={s.show} style={at(2.6)}><text x="244" y="152" textAnchor="middle">Look again</text></g>
</>;

const Journal = () => <>
  <rect x="66" y="12" width="168" height="136" rx="10" fill="#fff" /><path d="M92 12v136" stroke="#fdba74" strokeWidth="2" />{[34, 80, 126].map((y) => <circle key={y} cx="79" cy={y} r="5" fill="#d4d4d4" />)}
  {[["Why I entered", 40, 0.3], ["My stop loss", 80, 1.2], ["What I learned", 120, 2.1]].map(([t, y, d]) => <g key={t}><text className={s.write} style={at(d)} x="102" y={y}>{t}</text><path d={`M102 ${y + 9}H216`} stroke="#e5e5e5" strokeWidth="2" /><Tick x={234} y={y - 4} delay={d + 0.6} /></g>)}
</>;

export default function RuleArt({ name }) {
  const Art = { Levels, Close, Stop, OnePercent, Reward, TwoLosses, News, Journal }[name];
  return <svg viewBox="0 0 300 160" className={s.art} aria-hidden="true"><Art /></svg>;
}
