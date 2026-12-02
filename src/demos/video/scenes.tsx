import type { CSSProperties, ReactNode } from 'react';

/** Every scene is drawn in a 400×225 frame (16:9). */
export const FW = 400;
export const FH = 225;

export const DUSK = {
  far: 'M0 150 L40 128 L85 142 L130 110 L175 135 L220 118 L270 140 L320 108 L365 130 L400 120 L400 225 L0 225Z',
  mid: 'M0 172 L60 148 L110 166 L170 140 L230 168 L290 150 L350 172 L400 156 L400 225 L0 225Z',
  fg: 'M0 202 Q100 178 200 196 T400 188 L400 225 L0 225Z',
};

interface LayerProps {
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
  viewBox?: string;
}

export function Layer({ className = '', style, children, viewBox = `0 0 ${FW} ${FH}` }: LayerProps) {
  return (
    <svg viewBox={viewBox} preserveAspectRatio="xMidYMid slice" className={`absolute inset-0 h-full w-full ${className}`} style={style}>
      {children}
    </svg>
  );
}

interface SceneProps {
  className?: string;
  style?: CSSProperties;
  /** Optional element rendered between the sky and the mountains. */
  between?: ReactNode;
  children?: ReactNode;
}

export function Dusk({ className = '', style, between, children }: SceneProps) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`} style={style}>
      <Layer className="l-sky">
        <defs>
          <linearGradient id="dusk-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2c2552" />
            <stop offset="0.55" stopColor="#8a4f72" />
            <stop offset="1" stopColor="#f0a66a" />
          </linearGradient>
          <radialGradient id="dusk-sun" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0.55" stopColor="#ffe3b0" />
            <stop offset="1" stopColor="#ffe3b0" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width={FW} height={FH} fill="url(#dusk-sky)" />
      </Layer>
      <Layer className="l-sun">
        <circle cx="250" cy="112" r="34" fill="url(#dusk-sun)" />
      </Layer>
      {between}
      <Layer className="l-far"><path d={DUSK.far} fill="#6a4569" /></Layer>
      <Layer className="l-mid"><path d={DUSK.mid} fill="#432c4f" /></Layer>
      <Layer className="l-fg">
        <path d={DUSK.fg} fill="#22182b" />
        {[[30, 190], [52, 186], [330, 182], [356, 186], [372, 184]].map(([x, y]) => (
          <path key={x} d={`M${x} ${y} l7 -26 l7 26z`} fill="#1a1222" />
        ))}
      </Layer>
      {children}
    </div>
  );
}

const windows = (x: number, y: number, w: number, h: number, seed: number) => {
  const out: ReactNode[] = [];
  for (let r = 0; r < Math.floor(h / 12); r++)
    for (let c = 0; c < Math.floor(w / 9); c++) {
      const lit = ((r * 7 + c * 13 + seed) % 5) < 2;
      if (lit) out.push(<rect key={`${seed}-${r}-${c}`} x={x + 3 + c * 9} y={y + 6 + r * 12} width="4" height="5" fill="#f2c46d" opacity={0.55 + ((r + c) % 3) * 0.15} />);
    }
  return out;
};

export function City({ className = '', style, children }: SceneProps) {
  const far = [[0, 120, 50], [46, 96, 40], [84, 132, 36], [150, 104, 44], [300, 110, 50], [346, 90, 54]];
  const near = [[10, 150, 56], [70, 128, 48], [124, 160, 40], [288, 140, 46], [338, 158, 62]];
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`} style={style}>
      <Layer className="l-sky">
        <defs>
          <linearGradient id="city-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0e1630" />
            <stop offset="1" stopColor="#2b4677" />
          </linearGradient>
        </defs>
        <rect width={FW} height={FH} fill="url(#city-sky)" />
        {[[40, 30], [90, 60], [160, 24], [330, 40], [370, 70], [210, 50]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1" fill="#fff" opacity=".7" />)}
      </Layer>
      <Layer className="l-sun">
        <circle cx="250" cy="112" r="20" fill="#e9eefb" />
        <circle cx="244" cy="106" r="4" fill="#cfd8ee" />
        <circle cx="256" cy="118" r="3" fill="#cfd8ee" />
      </Layer>
      <Layer className="l-far">
        {far.map(([x, y, w]) => <rect key={x} x={x} y={y} width={w} height={FH - y} fill="#1b2a4a" />)}
      </Layer>
      <Layer className="l-mid">
        {near.map(([x, y, w], k) => (
          <g key={x}>
            <rect x={x} y={y} width={w} height={FH - y} fill="#0d1528" />
            {windows(x, y, w, FH - y, k)}
          </g>
        ))}
        <rect y="212" width={FW} height="13" fill="#090f1d" />
      </Layer>
      {children}
    </div>
  );
}

export function Person({ className = '', style, arm = false }: { className?: string; style?: CSSProperties; arm?: boolean }) {
  return (
    <svg viewBox={`0 0 ${FW} ${FH}`} className={`absolute inset-0 h-full w-full overflow-visible ${className}`} style={style}>
      <path d="M128 225 Q132 166 200 158 Q268 166 272 225Z" fill="#3b3049" />
      <rect x="189" y="138" width="22" height="26" rx="8" fill="#c48f6c" />
      <ellipse cx="200" cy="114" rx="26" ry="31" fill="#d9a581" />
      <path d="M173 110 Q172 80 200 80 Q230 80 228 108 Q222 92 200 94 Q182 94 173 110Z" fill="#2a1f1c" />
      {arm && (
        <g className="p-arm" style={{ transformOrigin: '250px 180px', transformBox: 'view-box' }}>
          <rect x="242" y="176" width="16" height="70" rx="8" fill="#3b3049" />
          <circle cx="250" cy="248" r="10" fill="#d9a581" />
        </g>
      )}
    </svg>
  );
}

export function Studio({ className = '', style, children, arm = false, personClass = '' }: SceneProps & { arm?: boolean; personClass?: string }) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`} style={style}>
      {/* Three depths (wall, plant, person) so camera moves can scale them apart. */}
      <Layer className="st-wall">
        <defs>
          <linearGradient id="studio-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#36585c" />
            <stop offset="1" stopColor="#1a2a2e" />
          </linearGradient>
          <radialGradient id="studio-lamp" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#f2c48a" stopOpacity=".55" />
            <stop offset="1" stopColor="#f2c48a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width={FW} height={FH} fill="url(#studio-bg)" />
        <circle cx="96" cy="70" r="90" fill="url(#studio-lamp)" />
        <rect x="300" y="60" width="70" height="5" fill="#223a3e" />
        <rect x="306" y="40" width="10" height="20" fill="#5c7f7a" />
        <rect x="320" y="46" width="8" height="14" fill="#8b6a52" />
        <rect x="334" y="36" width="12" height="24" fill="#4c5f78" />
      </Layer>
      <Layer className="st-plant">
        <path d="M330 140 q-14 -30 4 -50 q16 20 0 50z" fill="#3e6b55" />
        <rect x="324" y="140" width="20" height="30" rx="3" fill="#7a5a45" />
      </Layer>
      <Person className={`st-person ${personClass}`} arm={arm} />
      {children}
    </div>
  );
}

export function Sea({ className = '', style, children }: SceneProps) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`} style={style}>
      <Layer>
        <defs>
          <linearGradient id="sea-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7fb6df" />
            <stop offset="1" stopColor="#e2eff5" />
          </linearGradient>
          <linearGradient id="sea-water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3b84a8" />
            <stop offset="1" stopColor="#1f4f6c" />
          </linearGradient>
        </defs>
        <rect width={FW} height={FH} fill="url(#sea-sky)" />
        <circle cx="310" cy="58" r="16" fill="#fff6cf" />
        <rect y="140" width={FW} height="85" fill="url(#sea-water)" />
        {[160, 178, 198].map((y, k) => <path key={y} d={`M${20 + k * 30} ${y} h60 M${200 + k * 20} ${y + 6} h80`} stroke="#bfe0ee" strokeWidth="1.5" opacity=".5" />)}
        <path d="M120 140 l40 0 l-6 9 l-28 0z" fill="#2b2b3a" />
        <path d="M140 138 l0 -44 l24 40z" fill="#f4f1ea" />
        <path d="M138 138 l0 -36 l-18 34z" fill="#e7d9c2" />
      </Layer>
      {children}
    </div>
  );
}

/** A side-on walking figure. Legs swing with CSS. */
export function Walker({ className = '', style, color = '#1c1424', skin = '#d9a581' }: { className?: string; style?: CSSProperties; color?: string; skin?: string }) {
  return (
    <svg viewBox="0 0 40 90" className={`absolute ${className}`} style={style}>
      <g className="w-leg-a" style={{ transformOrigin: '20px 52px' }}><rect x="16" y="50" width="8" height="38" rx="4" fill={color} /></g>
      <g className="w-leg-b" style={{ transformOrigin: '20px 52px' }}><rect x="16" y="50" width="8" height="38" rx="4" fill={color} opacity=".8" /></g>
      <rect x="11" y="20" width="18" height="36" rx="8" fill={color} />
      <g className="w-arm" style={{ transformOrigin: '20px 24px' }}><rect x="17" y="22" width="6" height="28" rx="3" fill={skin} opacity=".85" /></g>
      <circle cx="20" cy="11" r="9" fill={skin} />
    </svg>
  );
}
