// Vector artwork. Placeholders that can be swapped for photos later.
const YELLOW = "#FFD60A";

// Bristle rows: [y, height, left end, right end]. Uneven ends make it read as one dry brush stroke.
const BRISTLES = [
  [1, 5, 96, 372], [5, 8, 30, 388], [12, 9, 12, 381], [20, 10, 17, 393], [29, 11, 5, 389], [39, 10, 9, 398], [48, 11, 2, 392],
  [58, 11, 7, 396], [68, 10, 3, 386], [77, 11, 14, 394], [87, 9, 8, 383], [95, 8, 24, 390], [102, 8, 15, 366], [109, 5, 44, 340], [115, 3, 70, 236],
];

export function Brush({ color = YELLOW, className = "" }) {
  return (
    <svg className={`brush ${className}`} viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true" fill={color}>
      <path d="M34 7H370V104H34z" />
      {BRISTLES.map(([y, h, x1, x2]) => (
        <path key={y} d={`M${x1} ${y + h * 0.6}Q${x1 + 6} ${y} ${x1 + 22} ${y}H${x2 - 26}Q${x2 - 8} ${y} ${x2} ${y + h * 0.4}Q${x2 - 10} ${y + h + 1} ${x2 - 30} ${y + h + 1}H${x1 + 20}Q${x1 + 6} ${y + h + 1} ${x1} ${y + h * 0.6}z`} />
      ))}
    </svg>
  );
}

// Yellow brush behind words, as in the thumbnails. The black one is the .slab class.
export function Mark({ children }) {
  return <span className="mark"><Brush />{children}</span>;
}

export function GoldBars() {
  const bar = (x, y) => (
    <g transform={`translate(${x} ${y})`} key={`${x}-${y}`}>
      <path d="M12 0h48l10 22H0z" fill="#FFD94A" />
      <path d="M60 0l14-8 12 21-16 9z" fill="#C98A00" />
      <path d="M12 0l14-8h48L60 0z" fill="#FFF0A6" />
      <path d="M20 6h32l4 10H15z" fill="#EDB313" />
    </g>
  );
  return (
    <svg className="gold-bars" viewBox="0 0 176 76" aria-hidden="true">
      {[[2, 48], [84, 48], [43, 18]].map(([x, y]) => bar(x, y))}
    </svg>
  );
}

// [open, close] pairs; each candle starts where the last one ended.
const MOVES = [8, -5, 11, 7, -9, -6, 10, 13, -4, 9, -12, -5, 7, 12, 10, -6, 9, -10, 14, 8, -7, -9, 6, 13, 11, -5, 8, -11, 9, 12, -4, 10, -8, 13, 7, -6, 11, 9];

export function CandleRun() {
  let price = 40;
  return (
    <svg className="candle-run" viewBox={`0 0 ${MOVES.length * 30} 260`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {MOVES.map((move, i) => {
        const open = price;
        price += move;
        const top = 250 - Math.max(open, price) * 1.45;
        const height = Math.abs(move) * 1.45 + 4;
        const color = move > 0 ? YELLOW : "#000";
        const wick = 6 + ((i * 7) % 11);
        return (
          <g key={i} fill={color}>
            <rect x={i * 30 + 14} y={top - wick} width="2" height={height + wick * 2} />
            <rect x={i * 30 + 9} y={top} width="12" height={height} rx="1.5" />
          </g>
        );
      })}
    </svg>
  );
}

function Candle({ x, open, close, high, low, w = 34 }) {
  const color = close < open ? YELLOW : "#000"; // y grows downwards
  return (
    <g fill={color}>
      <rect x={x - 2} y={high} width="4" height={low - high} />
      <rect x={x - w / 2} y={Math.min(open, close)} width={w} height={Math.abs(open - close)} rx="3" />
    </g>
  );
}

const line = { fill: "none", stroke: "#000", strokeWidth: 5, strokeLinejoin: "round", strokeLinecap: "round" };

const CHAPTER_ART = {
  types: (
    <>
      {[["Scalping", "minutes", 60], ["Intraday", "hours", 130], ["Swing", "days", 215], ["Positional", "weeks", 300]].map(([name, time, w], i) => (
        <g key={name} transform={`translate(30 ${34 + i * 70})`}>
          <text y="0" fontSize="17" fontWeight="600">{name}</text>
          <rect y="12" width={w} height="24" rx="4" fill={i === 3 ? "#8a8a8a" : i === 2 ? YELLOW : i === 1 ? "#d9d9d9" : "#000"} />
          <text x={w + 12} y="30" fontSize="16">{time}</text>
        </g>
      ))}
    </>
  ),
  candles: (
    <>
      <Candle x={150} open={230} close={100} high={48} low={276} w={70} />
      <Candle x={330} open={100} close={230} high={48} low={276} w={70} />
      <g fontSize="16" fontWeight="500">
        <text x="166" y="58">High</text><text x="196" y="106">Close</text><text x="196" y="234">Open</text><text x="166" y="278">Low</text>
        <text x="346" y="58">High</text><text x="376" y="106">Open</text><text x="376" y="234">Close</text><text x="346" y="278">Low</text>
      </g>
    </>
  ),
  patterns: (
    <>
      <path d="M40 210H440" stroke={YELLOW} strokeWidth="5" strokeDasharray="10 9" />
      <path {...line} d="M30 270L110 130L165 210L240 60L315 210L370 130L418 224L446 280" />
      <g fontSize="16" fontWeight="600" textAnchor="middle"><text x="110" y="116">Shoulder</text><text x="240" y="46">Head</text><text x="370" y="116">Shoulder</text></g>
      <text x="240" y="234" textAnchor="middle" fontSize="15" fontWeight="600">Neckline</text>
    </>
  ),
  levels: (
    <>
      <rect x="24" y="52" width="432" height="36" fill="#000" opacity=".18" /><rect x="24" y="236" width="432" height="36" fill={YELLOW} opacity=".18" />
      <path {...line} d="M30 160L85 250L165 76L240 250L320 74L385 246L446 150" />
      <text x="24" y="42" fontSize="16" fontWeight="600">Resistance</text><text x="24" y="296" fontSize="16" fontWeight="600">Support</text>
    </>
  ),
  trendline: (
    <>
      <path d="M30 288L456 118" stroke={YELLOW} strokeWidth="12" strokeLinecap="round" />
      <path {...line} d="M40 278L105 170L172 226L245 104L312 170L380 52L436 122" />
      {[[172, 226], [312, 170], [436, 122]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="9" fill="#fff" stroke="#000" strokeWidth="5" />)}
    </>
  ),
  strategies: (
    <>
      <rect x="230" y="56" width="190" height="124" fill={YELLOW} opacity=".2" /><rect x="230" y="180" width="190" height="60" fill="#000" opacity=".2" />
      <path d="M230 180H420" stroke="#000" strokeWidth="3" />
      <Candle x={50} open={140} close={190} high={120} low={210} /><Candle x={98} open={190} close={232} high={176} low={250} />
      <Candle x={146} open={232} close={204} high={190} low={246} /><Candle x={194} open={204} close={180} high={166} low={216} />
      <path {...line} stroke={YELLOW} d="M238 176L290 128L322 150L404 66M404 66l-24 4M404 66l-4 24" />
      <g fontSize="16" fontWeight="600"><text x="230" y="46">Target</text><text x="426" y="186">Entry</text><text x="230" y="262">Stop loss</text></g>
    </>
  ),
};

export function ChapterArt({ name, title }) {
  return <svg className="chapter-art" viewBox="0 0 480 312" role="img" aria-label={`Drawing: ${title}`}>{CHAPTER_ART[name]}</svg>;
}
