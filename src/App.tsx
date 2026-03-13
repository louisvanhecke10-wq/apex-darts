// @ts-nocheck
import { useState, useEffect, useCallback } from 'react';
import {
  Home,
  Target,
  User,
  ChevronRight,
  RotateCcw,
  Monitor,
  Users,
} from 'lucide-react';

const G = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html, body, #root { height: 100%; background: #000; }
    body { font-family: 'Plus Jakarta Sans', sans-serif; -webkit-font-smoothing: antialiased; overflow: hidden; }
    :root {
      --bg: #000000;
      --surface: rgba(255,255,255,0.05);
      --border: rgba(255,255,255,0.10);
      --border-bright: rgba(255,255,255,0.18);
      --teal: #2dd4bf; --lime: #99f6e4; --violet: #a78bfa;
      --magenta: #f472b6; --amber: #fbbf24; --danger: #f87171;
      --grad-main: linear-gradient(135deg, #99f6e4 0%, #2dd4bf 100%);
      --grad-violet: linear-gradient(135deg, #a78bfa 0%, #f472b6 100%);
      --grad-amber: linear-gradient(135deg, #fbbf24 0%, #f97316 100%);
      --glow-teal: 0 0 24px rgba(45,212,191,0.45), 0 0 60px rgba(45,212,191,0.15);
      --glow-violet: 0 0 24px rgba(167,139,250,0.45), 0 0 60px rgba(167,139,250,0.15);
      --nav-height: 80px;
    }
    @keyframes fadeUp { from{opacity:0;transform:translateY(18px);}to{opacity:1;transform:translateY(0);} }
    @keyframes fadeIn { from{opacity:0;}to{opacity:1;} }
    @keyframes pulseGlow { 0%,100%{opacity:1;}50%{opacity:0.55;} }
    @keyframes scaleIn { from{transform:scale(0.94);opacity:0;}to{transform:scale(1);opacity:1;} }
    @keyframes slideUp { from{transform:translateY(30px);opacity:0;}to{transform:translateY(0);opacity:1;} }
    .fade-up  { animation: fadeUp  0.38s cubic-bezier(.22,1,.36,1) both; }
    .fade-in  { animation: fadeIn  0.28s ease both; }
    .scale-in { animation: scaleIn 0.32s cubic-bezier(.22,1,.36,1) both; }
    .slide-up { animation: slideUp 0.35s cubic-bezier(.22,1,.36,1) both; }
    .live-dot { animation: pulseGlow 1.6s ease-in-out infinite; }
    ::-webkit-scrollbar { width: 3px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 2px; }
    .tab-content {
      flex: 1; overflow-y: auto;
      padding: 16px 18px calc(var(--nav-height) + 16px);
      -webkit-overflow-scrolling: touch;
    }
  `}</style>
);

/* ── CONSTANTS ── */
const CHECKOUT_TABLE: Record<number, string> = {
  170: 'T20 T20 Bull',
  167: 'T20 T19 Bull',
  164: 'T19 T19 Bull',
  161: 'T20 T17 Bull',
  160: 'T20 T20 D20',
  158: 'T20 T20 D19',
  157: 'T20 T19 D20',
  156: 'T20 T20 D18',
  155: 'T20 T19 D19',
  154: 'T20 T18 D20',
  153: 'T20 T19 D18',
  152: 'T20 T20 D16',
  151: 'T20 T17 D20',
  150: 'T20 T18 D18',
  149: 'T20 T19 D16',
  148: 'T20 T16 D20',
  147: 'T20 T17 D18',
  146: 'T20 T18 D16',
  145: 'T20 T15 D20',
  144: 'T20 T20 D12',
  143: 'T20 T17 D16',
  142: 'T20 T14 D20',
  141: 'T20 T19 D12',
  140: 'T20 T16 D16',
  139: 'T20 T13 D20',
  138: 'T20 T18 D12',
  137: 'T20 T15 D16',
  136: 'T20 T20 D8',
  135: 'T20 T17 D12',
  134: 'T20 T14 D16',
  133: 'T20 T19 D8',
  132: 'T20 T16 D12',
  131: 'T20 T13 D16',
  130: 'T20 T18 D8',
  100: 'T20 D20',
  99: 'T19 S10 D16',
  98: 'T20 D19',
  97: 'T19 D20',
  96: 'T20 D18',
  95: 'T19 D19',
  94: 'T18 D20',
  93: 'T19 D18',
  92: 'T20 D16',
  91: 'T17 D20',
  90: 'T18 D18',
  89: 'T19 D16',
  88: 'T20 D14',
  87: 'T17 D18',
  86: 'T18 D16',
  85: 'T15 D20',
  84: 'T20 D12',
  83: 'T17 D16',
  82: 'T14 D20',
  81: 'T19 D12',
  80: 'T16 D16',
  79: 'T13 D20',
  78: 'T18 D12',
  77: 'T15 D16',
  76: 'T20 D8',
  75: 'T17 D12',
  74: 'T14 D16',
  73: 'T19 D8',
  72: 'T16 D12',
  71: 'T13 D16',
  70: 'T18 D8',
  69: 'T19 D6',
  68: 'T20 D4',
  67: 'T17 D8',
  66: 'T10 D18',
  65: 'T15 D10',
  64: 'T16 D8',
  63: 'T13 D12',
  62: 'T10 D16',
  61: 'T15 D8',
  60: 'S20 D20',
  50: 'Bull',
  40: 'D20',
  38: 'D19',
  36: 'D18',
  34: 'D17',
  32: 'D16',
  30: 'D15',
  28: 'D14',
  26: 'D13',
  24: 'D12',
  22: 'D11',
  20: 'D10',
  18: 'D9',
  16: 'D8',
  14: 'D7',
  12: 'D6',
  10: 'D5',
  8: 'D4',
  6: 'D3',
  4: 'D2',
  2: 'D1',
};

interface AILevel {
  name: string;
  ppd: number;
  grad: string;
  glow: string;
  color: string;
  accuracy: number;
  treble: number;
  bull: number;
}
const AI_LEVELS: AILevel[] = [
  {
    name: 'Novice',
    ppd: 25,
    grad: 'linear-gradient(135deg,#6b7280,#4b5563)',
    glow: 'rgba(107,114,128,0.4)',
    color: '#9ca3af',
    accuracy: 0.35,
    treble: 0.02,
    bull: 0.01,
  },
  {
    name: 'Amateur',
    ppd: 40,
    grad: 'linear-gradient(135deg,#34d399,#059669)',
    glow: 'rgba(52,211,153,0.4)',
    color: '#34d399',
    accuracy: 0.5,
    treble: 0.06,
    bull: 0.03,
  },
  {
    name: 'Inter.',
    ppd: 55,
    grad: 'linear-gradient(135deg,#60a5fa,#3b82f6)',
    glow: 'rgba(96,165,250,0.4)',
    color: '#60a5fa',
    accuracy: 0.62,
    treble: 0.12,
    bull: 0.06,
  },
  {
    name: 'Avancé',
    ppd: 70,
    grad: 'linear-gradient(135deg,#a78bfa,#7c3aed)',
    glow: 'rgba(167,139,250,0.4)',
    color: '#a78bfa',
    accuracy: 0.75,
    treble: 0.2,
    bull: 0.1,
  },
  {
    name: 'Expert',
    ppd: 85,
    grad: 'linear-gradient(135deg,#fbbf24,#f59e0b)',
    glow: 'rgba(251,191,36,0.4)',
    color: '#fbbf24',
    accuracy: 0.85,
    treble: 0.3,
    bull: 0.15,
  },
  {
    name: 'Légende',
    ppd: 100,
    grad: 'linear-gradient(135deg,#99f6e4,#2dd4bf)',
    glow: 'rgba(45,212,191,0.5)',
    color: '#2dd4bf',
    accuracy: 0.95,
    treble: 0.45,
    bull: 0.22,
  },
];

const CRICKET_NUMBERS: (number | string)[] = [20, 19, 18, 17, 16, 15, 'Bull'];

interface Profile {
  totalGames: number;
  totalWins: number;
  totalDarts: number;
  totalScore: number;
  best180s: number;
  total180s: number;
  bestCheckout: number;
  doubleAttempts: number;
  doubleHits: number;
  matchHistory: MatchRecord[];
}
interface MatchRecord {
  mode: string;
  winner: number;
  startScore?: number;
  doubleOut?: boolean;
  aiLevel?: number;
  vsLocal?: boolean;
  p2name?: string;
  date?: number;
}
interface GameConfig {
  start: number;
  doubleOut: boolean;
  aiLevel: number;
}
interface ActiveGame {
  mode: string;
  vsLocal: boolean;
  p2name: string;
  aiLevel: number;
  startScore: number;
  doubleOut: boolean;
}

const DEFAULT_PROFILE: Profile = {
  totalGames: 0,
  totalWins: 0,
  totalDarts: 0,
  totalScore: 0,
  best180s: 0,
  total180s: 0,
  bestCheckout: 0,
  doubleAttempts: 0,
  doubleHits: 0,
  matchHistory: [],
};

/* ── LOCAL STORAGE ── */
const LS_KEY = 'apex_darts_v1';
function loadProfile(): Profile {
  try {
    return {
      ...DEFAULT_PROFILE,
      ...(JSON.parse(localStorage.getItem(LS_KEY) ?? '{}') as Partial<Profile>),
    };
  } catch {
    return { ...DEFAULT_PROFILE };
  }
}
function saveProfile(p: Profile): void {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(p));
  } catch {}
}

/* ── SPEECH ── */
const SCORE_NAMES: Record<number, string> = {
  180: 'One Hundred and Eighty!',
  170: 'One Hundred and Seventy!',
  160: 'One Hundred and Sixty!',
  150: 'One Hundred and Fifty!',
  140: 'One Hundred and Forty!',
  130: 'One Hundred and Thirty!',
  120: 'One Hundred and Twenty!',
  100: 'One Hundred!',
  81: 'Eighty One!',
  60: 'Sixty!',
  50: 'Fifty!',
  26: 'Twenty Six!',
  3: 'Three!',
  0: 'No score!',
};
function n2w(n: number): string {
  if (!n) return 'Zero!';
  const o = [
    '',
    'One',
    'Two',
    'Three',
    'Four',
    'Five',
    'Six',
    'Seven',
    'Eight',
    'Nine',
    'Ten',
    'Eleven',
    'Twelve',
    'Thirteen',
    'Fourteen',
    'Fifteen',
    'Sixteen',
    'Seventeen',
    'Eighteen',
    'Nineteen',
  ];
  const t = [
    '',
    '',
    'Twenty',
    'Thirty',
    'Forty',
    'Fifty',
    'Sixty',
    'Seventy',
    'Eighty',
    'Ninety',
  ];
  if (n < 20) return o[n] + '!';
  if (n < 100)
    return t[Math.floor(n / 10)] + (n % 10 ? ' ' + o[n % 10] : '') + '!';
  if (n === 100) return 'One Hundred!';
  if (n < 200) return 'One Hundred and ' + n2w(n - 100).replace('!', '') + '!';
  return n + '!';
}
function say(total: number): void {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utt = new SpeechSynthesisUtterance(SCORE_NAMES[total] ?? n2w(total));
  utt.lang = 'en-GB';
  utt.rate = 0.82;
  utt.pitch = 0.55;
  utt.volume = 1;
  const voices = window.speechSynthesis.getVoices();
  const v =
    voices.find(
      (v) =>
        (v.name.includes('Daniel') || v.name.includes('Google UK')) &&
        v.lang.startsWith('en')
    ) ?? voices.find((v) => v.lang.startsWith('en'));
  if (v) utt.voice = v;
  window.speechSynthesis.speak(utt);
}

/* ── AI ENGINE ── */
function aiThrow(lvl: number, target: number | null = null): number {
  const l = AI_LEVELS[lvl],
    r = Math.random();
  if (r < l.bull) return 50;
  if (r < l.bull + l.treble) {
    const s = target ?? Math.floor(Math.random() * 20) + 1;
    return s * 3;
  }
  if (r < l.accuracy) {
    const s = target ?? Math.floor(Math.random() * 20) + 1;
    return s;
  }
  return Math.floor(Math.random() * 20) + 1;
}
function aiTurn501(rem: number, lvl: number, dbl: boolean): number {
  let score = 0;
  for (let i = 0; i < 3; i++) {
    const left = rem - score;
    if (left <= 0) break;
    let d: number;
    if (left <= 40 && dbl) {
      const db = left / 2;
      d =
        Number.isInteger(db) && db <= 20
          ? Math.random() < AI_LEVELS[lvl].accuracy
            ? left
            : aiThrow(lvl)
          : aiThrow(lvl, Math.min(20, left - 2));
    } else {
      d = aiThrow(lvl, 20);
    }
    const c = Math.min(d, left);
    if (dbl && left - c === 1) continue;
    score += c;
  }
  return Math.min(score, rem - (dbl ? 2 : 0));
}

/* ── PRIMITIVES ── */
interface CardProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
  glow?: string;
}
function Card({ children, style = {}, className = '', glow }: CardProps) {
  return (
    <div
      className={className}
      style={{
        background: 'rgba(255,255,255,0.05)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        border: '1px solid rgba(255,255,255,0.10)',
        borderRadius: 22,
        overflow: 'hidden',
        boxShadow: glow ?? 'none',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

interface PillBtnProps {
  children: React.ReactNode;
  onClick?: () => void;
  grad?: string;
  glow?: string;
  disabled?: boolean;
  outline?: boolean;
  small?: boolean;
  danger?: boolean;
  style?: React.CSSProperties;
}
function PillBtn({
  children,
  onClick,
  grad,
  glow,
  disabled = false,
  outline = false,
  small = false,
  danger = false,
  style = {},
}: PillBtnProps) {
  const base: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: 999,
    border: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontFamily: "'Plus Jakarta Sans',sans-serif",
    fontWeight: 700,
    fontSize: small ? '12px' : '15px',
    padding: small ? '7px 15px' : '14px 28px',
    transition: 'all 0.18s ease',
    opacity: disabled ? 0.38 : 1,
    userSelect: 'none',
    ...style,
  };
  if (danger)
    return (
      <button
        style={{
          ...base,
          background: 'rgba(248,113,113,0.12)',
          border: '1px solid rgba(248,113,113,0.25)',
          color: '#f87171',
        }}
        onClick={!disabled ? onClick : undefined}
      >
        {children}
      </button>
    );
  if (outline)
    return (
      <button
        style={{
          ...base,
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.14)',
          color: 'rgba(255,255,255,0.65)',
        }}
        onClick={!disabled ? onClick : undefined}
        onMouseEnter={(e) => {
          if (!disabled)
            (e.currentTarget as HTMLButtonElement).style.background =
              'rgba(255,255,255,0.08)';
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.background =
            'rgba(255,255,255,0.04)';
        }}
      >
        {children}
      </button>
    );
  return (
    <button
      style={{
        ...base,
        background: grad ?? 'var(--grad-main)',
        color: '#000',
        boxShadow: disabled ? 'none' : glow ?? 'var(--glow-teal)',
      }}
      onClick={!disabled ? onClick : undefined}
      onMouseEnter={(e) => {
        if (!disabled)
          (e.currentTarget as HTMLButtonElement).style.transform =
            'translateY(-1px) scale(1.02)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLButtonElement).style.transform = '';
      }}
    >
      {children}
    </button>
  );
}

interface TagProps {
  children: React.ReactNode;
  color?: string;
  textColor?: string;
  style?: React.CSSProperties;
}
function Tag({
  children,
  color = 'rgba(255,255,255,0.07)',
  textColor = 'rgba(255,255,255,0.5)',
  style = {},
}: TagProps) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        padding: '3px 11px',
        borderRadius: 999,
        background: color,
        color: textColor,
        fontSize: 11,
        fontWeight: 600,
        border: '1px solid rgba(255,255,255,0.08)',
        ...style,
      }}
    >
      {children}
    </span>
  );
}

interface StatProps {
  label: string;
  value: string | number;
  sub?: string;
  color?: string;
}
function Stat({ label, value, sub, color = '#2dd4bf' }: StatProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <span
        style={{
          fontSize: 11,
          fontWeight: 600,
          color: 'rgba(255,255,255,0.35)',
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontSize: 26,
          fontWeight: 800,
          color,
          textShadow: `0 0 20px ${color}66`,
          lineHeight: 1,
        }}
      >
        {value}
      </span>
      {sub && (
        <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>
          {sub}
        </span>
      )}
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        fontSize: 12,
        fontWeight: 700,
        color: 'rgba(255,255,255,0.3)',
        textTransform: 'uppercase',
        letterSpacing: '0.12em',
        marginBottom: 10,
        marginTop: 4,
      }}
    >
      {children}
    </div>
  );
}

/* ── NUMPAD ── */
interface NumPadProps {
  onScore: (v: number) => void;
  maxScore: number;
  doubleOut: boolean;
  disabled: boolean;
}
function NumPad({ onScore, maxScore, doubleOut, disabled }: NumPadProps) {
  const [input, setInput] = useState('');
  const handle = (k: string) => {
    if (disabled) return;
    if (k === 'C') {
      setInput('');
      return;
    }
    if (k === '⌫') {
      setInput((p) => p.slice(0, -1));
      return;
    }
    if (k === '✓') {
      const v = parseInt(input || '0');
      if (!isNaN(v) && v >= 0 && v <= Math.min(180, maxScore)) {
        onScore(v);
        setInput('');
      }
      return;
    }
    if (input.length < 3) setInput((p) => p + k);
  };
  const v = parseInt(input || '0');
  const valid = !isNaN(v) && v >= 0 && v <= Math.min(180, maxScore);
  const isCheckout =
    doubleOut && valid && !!input && v <= 40 && v % 2 === 0 && v > 0;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
      <div
        style={{
          background: 'rgba(0,0,0,0.5)',
          borderRadius: 16,
          padding: '12px 18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          border: '1px solid rgba(255,255,255,0.08)',
          minHeight: 58,
        }}
      >
        <span
          style={{
            fontSize: 34,
            fontWeight: 800,
            letterSpacing: '-1px',
            color: input
              ? valid
                ? '#fff'
                : '#f87171'
              : 'rgba(255,255,255,0.15)',
          }}
        >
          {input || '—'}
        </span>
        {input && (
          <Tag
            color={valid ? 'rgba(45,212,191,0.15)' : 'rgba(248,113,113,0.15)'}
            textColor={valid ? '#2dd4bf' : '#f87171'}
          >
            {isCheckout ? '🎯 Checkout' : valid ? '✓ OK' : '✗ Bust'}
          </Tag>
        )}
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3,1fr)',
          gap: 7,
        }}
      >
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫'].map(
          (k) => (
            <button
              key={k}
              onClick={() => handle(k)}
              disabled={disabled}
              style={{
                height: 50,
                borderRadius: 14,
                border: '1px solid rgba(255,255,255,0.08)',
                background:
                  k === 'C'
                    ? 'rgba(248,113,113,0.1)'
                    : k === '⌫'
                    ? 'rgba(251,191,36,0.07)'
                    : 'rgba(255,255,255,0.05)',
                color:
                  k === 'C'
                    ? '#f87171'
                    : k === '⌫'
                    ? '#fbbf24'
                    : 'rgba(255,255,255,0.85)',
                fontSize: 18,
                fontWeight: 700,
                cursor: disabled ? 'not-allowed' : 'pointer',
                transition: 'all 0.12s',
                fontFamily: "'Plus Jakarta Sans',sans-serif",
                opacity: disabled ? 0.35 : 1,
                backdropFilter: 'blur(8px)',
              }}
              onMouseEnter={(e) => {
                if (!disabled)
                  (e.currentTarget as HTMLButtonElement).style.background =
                    k === 'C'
                      ? 'rgba(248,113,113,0.18)'
                      : k === '⌫'
                      ? 'rgba(251,191,36,0.14)'
                      : 'rgba(255,255,255,0.10)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  k === 'C'
                    ? 'rgba(248,113,113,0.1)'
                    : k === '⌫'
                    ? 'rgba(251,191,36,0.07)'
                    : 'rgba(255,255,255,0.05)';
              }}
            >
              {k}
            </button>
          )
        )}
      </div>
      <button
        onClick={() => handle('✓')}
        disabled={disabled || !valid || !input}
        style={{
          width: '100%',
          height: 52,
          borderRadius: 999,
          border: 'none',
          cursor: disabled || !valid || !input ? 'not-allowed' : 'pointer',
          background:
            valid && input ? 'var(--grad-main)' : 'rgba(255,255,255,0.04)',
          color: valid && input ? '#000' : 'rgba(255,255,255,0.2)',
          fontFamily: "'Plus Jakarta Sans',sans-serif",
          fontWeight: 800,
          fontSize: 15,
          letterSpacing: '0.04em',
          opacity: disabled || !valid || !input ? 0.5 : 1,
          boxShadow: valid && input ? 'var(--glow-teal)' : 'none',
          transition: 'all 0.18s',
        }}
      >
        Submit Score
      </button>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4,1fr)',
          gap: 6,
        }}
      >
        {[60, 100, 140, 180].map((q) => (
          <button
            key={q}
            onClick={() => {
              if (!disabled && q <= maxScore) onScore(q);
            }}
            disabled={disabled || q > maxScore}
            style={{
              height: 36,
              borderRadius: 999,
              border: '1px solid rgba(255,255,255,0.08)',
              background: 'rgba(255,255,255,0.04)',
              color:
                q > maxScore
                  ? 'rgba(255,255,255,0.14)'
                  : 'rgba(255,255,255,0.6)',
              fontSize: 12,
              fontWeight: 700,
              cursor: disabled || q > maxScore ? 'not-allowed' : 'pointer',
              fontFamily: "'Plus Jakarta Sans',sans-serif",
              transition: 'all 0.12s',
            }}
            onMouseEnter={(e) => {
              if (!disabled && q <= maxScore)
                (e.currentTarget as HTMLButtonElement).style.background =
                  'rgba(255,255,255,0.09)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background =
                'rgba(255,255,255,0.04)';
            }}
          >
            {q === 180 ? '🎯' : ''}
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ── WIN OVERLAY ── */
interface WinOverlayProps {
  winner: number;
  p2name: string;
  onBack: () => void;
  onSave: (w: number) => void;
}
function WinOverlay({ winner, p2name, onBack, onSave }: WinOverlayProps) {
  useEffect(() => {
    onSave(winner);
  }, []);
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 100,
        background: 'rgba(0,0,0,0.9)',
        backdropFilter: 'blur(24px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 22,
      }}
    >
      <div className="scale-in" style={{ textAlign: 'center', padding: 36 }}>
        <div
          style={{
            fontSize: 72,
            marginBottom: 12,
            filter: `drop-shadow(0 0 24px ${
              winner === 0 ? '#2dd4bf' : '#a78bfa'
            })`,
          }}
        >
          {winner === 0 ? '🏆' : '🤖'}
        </div>
        <div
          style={{
            fontSize: 30,
            fontWeight: 800,
            marginBottom: 6,
            background:
              winner === 0 ? 'var(--grad-main)' : 'var(--grad-violet)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          {winner === 0
            ? 'Game Shot!'
            : winner === -1
            ? `${p2name} Wins!`
            : 'AI Wins!'}
        </div>
        <p
          style={{
            color: 'rgba(255,255,255,0.38)',
            fontSize: 13,
            marginBottom: 28,
          }}
        >
          {winner === 0 ? 'Outstanding performance!' : 'Better luck next time.'}
        </p>
        <PillBtn onClick={onBack}>Back to Menu</PillBtn>
      </div>
    </div>
  );
}

function AIThinking() {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '11px 16px',
        borderRadius: 16,
        background: 'rgba(167,139,250,0.07)',
        border: '1px solid rgba(167,139,250,0.18)',
      }}
    >
      <div style={{ display: 'flex', gap: 4 }}>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: '#a78bfa',
              animation: 'pulseGlow 1.2s ease-in-out infinite',
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
      </div>
      <span
        style={{
          color: '#a78bfa',
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: '0.04em',
        }}
      >
        AI is throwing…
      </span>
    </div>
  );
}

/* ── TURN HISTORY ── */
interface TurnEntry {
  player: number;
  score: number;
  remaining: number;
}
interface TurnHistoryProps {
  history: TurnEntry[];
  p2name?: string;
}
function TurnHistory({ history, p2name }: TurnHistoryProps) {
  if (!history.length) return null;
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        maxHeight: 150,
        overflowY: 'auto',
      }}
    >
      {[...history].reverse().map((h, i) => (
        <div
          key={i}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '7px 13px',
            borderRadius: 11,
            fontSize: 13,
            background:
              i === 0 ? 'rgba(255,255,255,0.055)' : 'rgba(255,255,255,0.02)',
            border: `1px solid ${
              i === 0 ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.04)'
            }`,
          }}
        >
          <span
            style={{
              color: 'rgba(255,255,255,0.28)',
              fontWeight: 500,
              width: 28,
            }}
          >
            T{history.length - i}
          </span>
          <Tag
            color={
              h.player === 0
                ? 'rgba(45,212,191,0.12)'
                : 'rgba(167,139,250,0.12)'
            }
            textColor={h.player === 0 ? '#2dd4bf' : '#a78bfa'}
            style={{ fontSize: 10 }}
          >
            {h.player === 0 ? 'YOU' : p2name ?? 'AI'}
          </Tag>
          <span style={{ color: '#fff', fontWeight: 700, fontSize: 15 }}>
            {h.score}
          </span>
          <span style={{ color: 'rgba(255,255,255,0.28)' }}>
            → {h.remaining}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ── PLAYER CARD ── */
interface PlayerCardProps {
  label: string;
  score: number;
  ppd: number;
  isActive: boolean;
  isPlayer: boolean;
  checkout?: string | null;
  isLocal?: boolean;
}
function PlayerCard({
  label,
  score,
  ppd,
  isActive,
  isPlayer,
  checkout,
  isLocal = false,
}: PlayerCardProps) {
  const color = isPlayer ? '#2dd4bf' : isLocal ? '#f472b6' : '#a78bfa';
  const glow = isPlayer
    ? 'rgba(45,212,191,0.22)'
    : isLocal
    ? 'rgba(244,114,182,0.22)'
    : 'rgba(167,139,250,0.22)';
  return (
    <Card
      style={{
        padding: 18,
        flex: 1,
        border: isActive
          ? `1px solid ${color}55`
          : '1px solid rgba(255,255,255,0.07)',
        boxShadow: isActive
          ? `0 0 28px ${glow},inset 0 0 20px ${glow}`
          : 'none',
        transition: 'all 0.3s ease',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 10,
        }}
      >
        <span
          style={{
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: '0.08em',
            color: 'rgba(255,255,255,0.4)',
            textTransform: 'uppercase',
          }}
        >
          {label}
        </span>
        {isActive && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <div
              className="live-dot"
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: color,
                boxShadow: `0 0 8px ${color}`,
              }}
            />
            <span
              style={{
                fontSize: 10,
                fontWeight: 700,
                color,
                letterSpacing: '0.06em',
              }}
            >
              LIVE
            </span>
          </div>
        )}
      </div>
      <div
        style={{
          fontSize: 50,
          fontWeight: 800,
          lineHeight: 1,
          letterSpacing: '-2px',
          color: '#fff',
          textShadow: isActive
            ? `0 0 28px ${color}88`
            : '0 0 8px rgba(255,255,255,0.1)',
        }}
      >
        {score}
      </div>
      <div style={{ marginTop: 9, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        <Tag>PPD {ppd}</Tag>
        {isPlayer && checkout && (
          <Tag color="rgba(45,212,191,0.12)" textColor="#2dd4bf">
            🎯 {checkout}
          </Tag>
        )}
      </div>
    </Card>
  );
}

/* ── GAME X01 ── */
interface Game501Props {
  startScore: number;
  doubleOut: boolean;
  aiLevel: number;
  vsLocal: boolean;
  p2name: string;
  onBack: () => void;
  onGameEnd: (r: MatchRecord) => void;
}
function Game501({
  startScore,
  doubleOut,
  aiLevel,
  vsLocal,
  p2name,
  onBack,
  onGameEnd,
}: Game501Props) {
  const [scores, setScores] = useState<[number, number]>([
    startScore,
    startScore,
  ]);
  const [turn, setTurn] = useState(0);
  const [history, setHistory] = useState<TurnEntry[]>([]);
  const [ppd, setPpd] = useState<[number, number]>([0, 0]);
  const [darts, setDarts] = useState<[number, number]>([0, 0]);
  const [winner, setWinner] = useState<number | null>(null);
  const [aiThinking, setAiThinking] = useState(false);
  const checkout = CHECKOUT_TABLE[scores[0]] ?? null;

  const checkWin = (r: number, who: number) => {
    if (r === 0) {
      setWinner(who);
      return true;
    }
    return false;
  };

  const handleScore = useCallback(
    (scored: number, player: number) => {
      if (winner !== null) return;
      const rem = scores[player] - scored;
      if (rem < 0 || (doubleOut && rem === 1)) {
        say(0);
        setTurn((t) => 1 - t);
        return;
      }
      say(scored);
      const nd: [number, number] = [darts[0], darts[1]];
      nd[player] += 3;
      const ns: [number, number] = [scores[0], scores[1]];
      ns[player] = rem;
      const np: [number, number] = [ppd[0], ppd[1]];
      np[player] =
        nd[player] > 0
          ? Math.round(((startScore - rem) / nd[player]) * 3 * 10) / 10
          : 0;
      setScores(ns);
      setDarts(nd);
      setPpd(np);
      setHistory((h) => [...h, { player, score: scored, remaining: rem }]);
      if (!checkWin(rem, player)) setTurn((t) => 1 - t);
    },
    [winner, scores, doubleOut, darts, ppd, startScore]
  );

  useEffect(() => {
    if (turn !== 1 || winner !== null || vsLocal) return;
    setAiThinking(true);
    const t = setTimeout(() => {
      const scored = aiTurn501(scores[1], aiLevel, doubleOut);
      handleScore(scored, 1);
      setAiThinking(false);
    }, 1600);
    return () => clearTimeout(t);
  }, [turn, winner, vsLocal]);

  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}
    >
      {winner !== null && (
        <WinOverlay
          winner={winner}
          p2name={p2name}
          onBack={onBack}
          onSave={(w) =>
            onGameEnd({
              mode: 'x01',
              winner: w,
              startScore,
              doubleOut,
              aiLevel,
              vsLocal,
              p2name,
            })
          }
        />
      )}
      <div style={{ display: 'flex', gap: 10 }}>
        <PlayerCard
          label="You"
          score={scores[0]}
          ppd={ppd[0]}
          isActive={turn === 0}
          isPlayer={true}
          checkout={checkout}
        />
        <PlayerCard
          label={vsLocal ? p2name || 'Player 2' : AI_LEVELS[aiLevel].name}
          score={scores[1]}
          ppd={ppd[1]}
          isActive={turn === 1}
          isPlayer={false}
          isLocal={vsLocal}
        />
      </div>
      {aiThinking && !vsLocal && <AIThinking />}
      {turn === 0 && winner === null && (
        <Card style={{ padding: 14 }}>
          <NumPad
            onScore={(s) => handleScore(s, 0)}
            maxScore={scores[0]}
            doubleOut={doubleOut}
            disabled={turn !== 0 || winner !== null}
          />
        </Card>
      )}
      {vsLocal && turn === 1 && winner === null && (
        <Card style={{ padding: 14 }}>
          <div
            style={{
              textAlign: 'center',
              marginBottom: 10,
              fontSize: 13,
              fontWeight: 600,
              color: 'rgba(255,255,255,0.45)',
            }}
          >
            {p2name || 'Player 2'}'s turn
          </div>
          <NumPad
            onScore={(s) => handleScore(s, 1)}
            maxScore={scores[1]}
            doubleOut={doubleOut}
            disabled={winner !== null}
          />
        </Card>
      )}
      <TurnHistory
        history={history}
        p2name={vsLocal ? p2name || 'P2' : undefined}
      />
    </div>
  );
}

/* ── GAME CRICKET ── */
type CricketMarks = Record<string, [number, number]>;
interface GameCricketProps {
  aiLevel: number;
  vsLocal: boolean;
  p2name: string;
  onBack: () => void;
  onGameEnd: (r: MatchRecord) => void;
}
function GameCricket({
  aiLevel,
  vsLocal,
  p2name,
  onBack,
  onGameEnd,
}: GameCricketProps) {
  const [marks, setMarks] = useState<CricketMarks>(() =>
    Object.fromEntries(
      CRICKET_NUMBERS.map((n) => [String(n), [0, 0] as [number, number]])
    )
  );
  const [pts, setPts] = useState<[number, number]>([0, 0]);
  const [turn, setTurn] = useState(0);
  const [winner, setWinner] = useState<number | null>(null);
  const [aiThinking, setAiThinking] = useState(false);
  const [inputNum, setInputNum] = useState<string | null>(null);

  const mkDisplay = (c: number) =>
    c === 0 ? '' : c === 1 ? '/' : c === 2 ? '✕' : '●';

  const applyThrow = (
    num: string,
    hits: number,
    p: number,
    m: CricketMarks,
    pt: [number, number]
  ) => {
    const cur = m[num][p],
      oth = m[num][1 - p];
    const nc = Math.min(3, cur + hits);
    const extra = Math.max(0, cur + hits - 3);
    const val = num === 'Bull' ? 25 : parseInt(num);
    const pts_gain = nc >= 3 && oth < 3 ? val * extra : 0;
    const nm = { ...m };
    nm[num] = p === 0 ? [nc, m[num][1]] : [m[num][0], nc];
    const np: [number, number] = [pt[0], pt[1]];
    np[p] += pts_gain;
    return { nm, np, pts_gain };
  };

  const checkWin = (nm: CricketMarks, np: [number, number], p: number) => {
    const allClosed = CRICKET_NUMBERS.every(
      (n) => nm[String(n)][0] >= 3 && nm[String(n)][1] >= 3
    );
    const myClosed = CRICKET_NUMBERS.every((n) => nm[String(n)][p] >= 3);
    if (allClosed || (myClosed && np[p] >= np[1 - p])) {
      setWinner(p);
      return true;
    }
    return false;
  };

  const submitThrow = (num: string, hits: number, p: number) => {
    const { nm, np, pts_gain } = applyThrow(num, hits, p, marks, pts);
    setMarks(nm);
    setPts(np);
    const val = num === 'Bull' ? 25 : parseInt(num);
    say(pts_gain || hits * val);
    setInputNum(null);
    if (!checkWin(nm, np, p)) setTurn((t) => 1 - t);
  };

  useEffect(() => {
    if (turn !== 1 || winner !== null || vsLocal) return;
    setAiThinking(true);
    const t = setTimeout(() => {
      const targets = CRICKET_NUMBERS.map(String).filter(
        (n) => marks[n][1] < 3
      );
      if (targets.length > 0) {
        const tgt = targets[Math.floor(Math.random() * targets.length)];
        submitThrow(tgt, Math.floor(Math.random() * 3) + 1, 1);
      } else setTurn(0);
      setAiThinking(false);
    }, 1500);
    return () => clearTimeout(t);
  }, [turn, winner, vsLocal]);

  const p2Label = vsLocal ? p2name || 'P2' : AI_LEVELS[aiLevel].name;

  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}
    >
      {winner !== null && (
        <WinOverlay
          winner={winner}
          p2name={p2Label}
          onBack={onBack}
          onSave={(w) =>
            onGameEnd({ mode: 'cricket', winner: w, vsLocal, p2name })
          }
        />
      )}
      <div style={{ display: 'flex', gap: 10 }}>
        {([0, 1] as const).map((p) => {
          const color = p === 0 ? '#2dd4bf' : vsLocal ? '#f472b6' : '#a78bfa';
          return (
            <Card
              key={p}
              style={{
                flex: 1,
                padding: 16,
                border:
                  turn === p
                    ? `1px solid ${color}44`
                    : '1px solid rgba(255,255,255,0.07)',
                boxShadow: turn === p ? `0 0 22px ${color}22` : '',
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  color: 'rgba(255,255,255,0.35)',
                  marginBottom: 6,
                  textTransform: 'uppercase',
                }}
              >
                {p === 0 ? 'You' : p2Label}
              </div>
              <div
                style={{
                  fontSize: 36,
                  fontWeight: 800,
                  color: '#fff',
                  lineHeight: 1,
                  textShadow: `0 0 18px ${color}55`,
                }}
              >
                {pts[p]}
              </div>
            </Card>
          );
        })}
      </div>
      {aiThinking && !vsLocal && <AIThinking />}
      <Card style={{ padding: 12 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 44px 1fr',
            gap: 4,
            alignItems: 'center',
            marginBottom: 8,
          }}
        >
          {['YOU', 'NUM', p2Label.toUpperCase().slice(0, 4)].map((h, i) => (
            <div
              key={i}
              style={{
                textAlign: 'center',
                fontSize: 10,
                fontWeight: 700,
                color: 'rgba(255,255,255,0.28)',
                letterSpacing: '0.1em',
              }}
            >
              {h}
            </div>
          ))}
        </div>
        {CRICKET_NUMBERS.map((num) => {
          const key = String(num);
          const [m0, m1] = marks[key];
          const closed = m0 >= 3 && m1 >= 3;
          const canTap =
            (turn === 0 || (vsLocal && turn === 1)) &&
            winner === null &&
            !closed;
          return (
            <div
              key={key}
              onClick={() => {
                if (canTap) setInputNum((n) => (n === key ? null : key));
              }}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 44px 1fr',
                gap: 6,
                alignItems: 'center',
                padding: '8px 6px',
                borderRadius: 12,
                marginBottom: 3,
                cursor: canTap ? 'pointer' : 'default',
                background:
                  inputNum === key
                    ? 'rgba(45,212,191,0.09)'
                    : closed
                    ? 'rgba(255,255,255,0.015)'
                    : 'rgba(255,255,255,0.025)',
                border:
                  inputNum === key
                    ? '1px solid rgba(45,212,191,0.3)'
                    : '1px solid transparent',
                transition: 'all 0.14s',
              }}
            >
              <div
                style={{
                  textAlign: 'center',
                  fontSize: 16,
                  fontWeight: 700,
                  color: m0 >= 3 ? '#2dd4bf' : 'rgba(255,255,255,0.3)',
                }}
              >
                {mkDisplay(m0)}
              </div>
              <div
                style={{
                  textAlign: 'center',
                  fontSize: 14,
                  fontWeight: 700,
                  color: closed
                    ? 'rgba(255,255,255,0.2)'
                    : 'rgba(255,255,255,0.85)',
                }}
              >
                {num}
              </div>
              <div
                style={{
                  textAlign: 'center',
                  fontSize: 16,
                  fontWeight: 700,
                  color:
                    m1 >= 3
                      ? vsLocal
                        ? '#f472b6'
                        : '#a78bfa'
                      : 'rgba(255,255,255,0.3)',
                }}
              >
                {mkDisplay(m1)}
              </div>
            </div>
          );
        })}
      </Card>
      {inputNum !== null && (
        <Card
          style={{ padding: 14, border: '1px solid rgba(45,212,191,0.22)' }}
        >
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: 'rgba(255,255,255,0.4)',
              marginBottom: 10,
              letterSpacing: '0.06em',
            }}
          >
            HITS ON <span style={{ color: '#2dd4bf' }}>{inputNum}</span> —{' '}
            {turn === 0 ? 'Your' : p2Label + "'s"} throw
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3,1fr)',
              gap: 8,
            }}
          >
            {[1, 2, 3].map((h) => (
              <PillBtn
                key={h}
                onClick={() => submitThrow(inputNum, h, turn)}
                grad="var(--grad-main)"
                glow="var(--glow-teal)"
                style={{ fontSize: 20, padding: '14px 0', width: '100%' }}
              >
                {h}
              </PillBtn>
            ))}
          </div>
          <div style={{ marginTop: 8 }}>
            <PillBtn
              outline
              onClick={() => setInputNum(null)}
              style={{ width: '100%', fontSize: 13, padding: '10px 0' }}
            >
              Cancel
            </PillBtn>
          </div>
        </Card>
      )}
      {(turn === 0 || (vsLocal && turn === 1)) &&
        winner === null &&
        !inputNum && (
          <p
            style={{
              textAlign: 'center',
              fontSize: 12,
              color: 'rgba(255,255,255,0.25)',
            }}
          >
            Tap a number to mark your throw
          </p>
        )}
    </div>
  );
}

/* ── GAME ATC ── */
interface GameATCProps {
  aiLevel: number;
  vsLocal: boolean;
  p2name: string;
  onBack: () => void;
  onGameEnd: (r: MatchRecord) => void;
}
function GameATC({
  aiLevel,
  vsLocal,
  p2name,
  onBack,
  onGameEnd,
}: GameATCProps) {
  const SEQ: (number | string)[] = [
    ...Array.from({ length: 20 }, (_, i) => i + 1),
    'Bull',
  ];
  const [pTarget, setPTarget] = useState(1);
  const [aTarget, setATarget] = useState(1);
  const [turn, setTurn] = useState(0);
  const [winner, setWinner] = useState<number | null>(null);
  const [aiThinking, setAiThinking] = useState(false);

  const handlePlayer = (hit: boolean) => {
    const curr = SEQ[pTarget - 1];
    if (hit) {
      say(typeof curr === 'number' ? curr : 50);
      const nx = pTarget + 1;
      if (nx > SEQ.length) {
        setWinner(0);
        return;
      }
      setPTarget(nx);
    }
    setTurn(1);
  };
  const handleP2 = (hit: boolean) => {
    const curr = SEQ[aTarget - 1];
    if (hit) {
      say(typeof curr === 'number' ? curr : 50);
      const nx = aTarget + 1;
      if (nx > SEQ.length) {
        setWinner(1);
        return;
      }
      setATarget(nx);
    }
    setTurn(0);
  };

  useEffect(() => {
    if (turn !== 1 || winner !== null || vsLocal) return;
    setAiThinking(true);
    const t = setTimeout(() => {
      const hit = Math.random() < AI_LEVELS[aiLevel].accuracy;
      const curr = SEQ[Math.min(aTarget - 1, SEQ.length - 1)];
      if (hit) {
        say(typeof curr === 'number' ? curr : 50);
        const nx = aTarget + 1;
        if (nx > SEQ.length) {
          setWinner(1);
          setAiThinking(false);
          return;
        }
        setATarget(nx);
      }
      setAiThinking(false);
      setTurn(0);
    }, 1200);
    return () => clearTimeout(t);
  }, [turn, winner, vsLocal]);

  const prog = (t: number) => Math.round(((t - 1) / SEQ.length) * 100);
  const p2Label = vsLocal ? p2name || 'P2' : AI_LEVELS[aiLevel].name;

  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}
    >
      {winner !== null && (
        <WinOverlay
          winner={winner}
          p2name={p2Label}
          onBack={onBack}
          onSave={(w) => onGameEnd({ mode: 'atc', winner: w, vsLocal, p2name })}
        />
      )}
      <div style={{ display: 'flex', gap: 10 }}>
        {([0, 1] as const).map((p) => {
          const target = p === 0 ? pTarget : aTarget;
          const curr = SEQ[Math.min(target - 1, SEQ.length - 1)];
          const color = p === 0 ? '#2dd4bf' : vsLocal ? '#f472b6' : '#a78bfa';
          const pr = prog(target);
          return (
            <Card
              key={p}
              style={{
                flex: 1,
                padding: 16,
                border:
                  turn === p
                    ? `1px solid ${color}44`
                    : '1px solid rgba(255,255,255,0.07)',
                boxShadow: turn === p ? `0 0 22px ${color}22` : '',
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: 'rgba(255,255,255,0.35)',
                  marginBottom: 8,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                }}
              >
                {p === 0 ? 'You' : p2Label}
              </div>
              <div
                style={{
                  fontSize: 44,
                  fontWeight: 800,
                  color: '#fff',
                  lineHeight: 1,
                  marginBottom: 9,
                  textShadow: `0 0 22px ${color}66`,
                }}
              >
                {target > SEQ.length ? '✓' : curr}
              </div>
              <div
                style={{
                  height: 3,
                  borderRadius: 999,
                  background: 'rgba(255,255,255,0.07)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    borderRadius: 999,
                    width: `${pr}%`,
                    background:
                      p === 0 ? 'var(--grad-main)' : 'var(--grad-violet)',
                    transition: 'width 0.4s ease',
                  }}
                />
              </div>
              <div
                style={{
                  fontSize: 10,
                  color: 'rgba(255,255,255,0.28)',
                  marginTop: 5,
                }}
              >
                {pr}%
              </div>
            </Card>
          );
        })}
      </div>
      {aiThinking && !vsLocal && <AIThinking />}
      {turn === 0 && winner === null && (
        <Card style={{ padding: 16 }}>
          <div style={{ textAlign: 'center', marginBottom: 14 }}>
            <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>
              Did you hit{' '}
            </span>
            <span style={{ fontSize: 22, fontWeight: 800, color: '#2dd4bf' }}>
              {SEQ[pTarget - 1]}
            </span>
            ?
          </div>
          <div
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}
          >
            <PillBtn
              onClick={() => handlePlayer(true)}
              grad="var(--grad-main)"
              glow="var(--glow-teal)"
              style={{ padding: '15px 0', fontSize: 15, width: '100%' }}
            >
              ✓ Hit
            </PillBtn>
            <PillBtn
              onClick={() => handlePlayer(false)}
              grad="linear-gradient(135deg,#f87171,#ef4444)"
              glow="0 0 20px rgba(248,113,113,0.4)"
              style={{ padding: '15px 0', fontSize: 15, width: '100%' }}
            >
              ✗ Miss
            </PillBtn>
          </div>
        </Card>
      )}
      {vsLocal && turn === 1 && winner === null && (
        <Card style={{ padding: 16 }}>
          <div style={{ textAlign: 'center', marginBottom: 14 }}>
            <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>
              {p2Label}, hit{' '}
            </span>
            <span style={{ fontSize: 22, fontWeight: 800, color: '#f472b6' }}>
              {SEQ[aTarget - 1]}
            </span>
            ?
          </div>
          <div
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}
          >
            <PillBtn
              onClick={() => handleP2(true)}
              grad="var(--grad-violet)"
              glow="var(--glow-violet)"
              style={{ padding: '15px 0', fontSize: 15, width: '100%' }}
            >
              ✓ Hit
            </PillBtn>
            <PillBtn
              onClick={() => handleP2(false)}
              grad="linear-gradient(135deg,#f87171,#ef4444)"
              glow="0 0 20px rgba(248,113,113,0.4)"
              style={{ padding: '15px 0', fontSize: 15, width: '100%' }}
            >
              ✗ Miss
            </PillBtn>
          </div>
        </Card>
      )}
      <Card style={{ padding: 12 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7,1fr)',
            gap: 4,
          }}
        >
          {SEQ.map((n, i) => {
            const d0 = pTarget > i + 1,
              d1 = aTarget > i + 1;
            return (
              <div
                key={String(n)}
                style={{
                  textAlign: 'center',
                  padding: '5px 2px',
                  borderRadius: 9,
                  fontSize: 11,
                  fontWeight: 700,
                  background:
                    d0 && d1
                      ? 'rgba(255,255,255,0.02)'
                      : d0
                      ? 'rgba(45,212,191,0.1)'
                      : d1
                      ? 'rgba(167,139,250,0.1)'
                      : 'rgba(255,255,255,0.03)',
                  color:
                    d0 && d1
                      ? 'rgba(255,255,255,0.18)'
                      : d0
                      ? '#2dd4bf'
                      : d1
                      ? '#a78bfa'
                      : 'rgba(255,255,255,0.38)',
                }}
              >
                {n}
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

/* ── TAB HOME ── */
interface TabHomeProps {
  profile: Profile;
  activeGame: ActiveGame | null;
  onResume: () => void;
  onNavigatePlay: () => void;
}
function TabHome({
  profile,
  activeGame,
  onResume,
  onNavigatePlay,
}: TabHomeProps) {
  const avgPpd =
    profile.totalDarts > 0
      ? Math.round((profile.totalScore / profile.totalDarts) * 3 * 10) / 10
      : 0;
  const winRate =
    profile.totalGames > 0
      ? Math.round((profile.totalWins / profile.totalGames) * 100)
      : 0;
  const doubleRate =
    profile.doubleAttempts > 0
      ? Math.round((profile.doubleHits / profile.doubleAttempts) * 100)
      : 0;
  const recentMatches = profile.matchHistory.slice(-5).reverse();

  const stats: Array<{
    label: string;
    value: string | number;
    sub: string;
    color: string;
  }> = [
    {
      label: 'Avg PPD',
      value: avgPpd,
      sub: `${profile.totalDarts} darts`,
      color: '#2dd4bf',
    },
    {
      label: '180s',
      value: profile.total180s,
      sub: `${profile.totalGames} games`,
      color: '#fbbf24',
    },
    {
      label: 'Win Rate',
      value: `${winRate}%`,
      sub: `${profile.totalWins} wins`,
      color: '#a78bfa',
    },
    {
      label: 'Double %',
      value: `${doubleRate}%`,
      sub: profile.bestCheckout ? `Best: ${profile.bestCheckout}` : '—',
      color: '#f472b6',
    },
  ];

  return (
    <div
      className="fade-up"
      style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
    >
      <div style={{ padding: '8px 0 4px' }}>
        <div
          style={{
            fontSize: 26,
            fontWeight: 800,
            color: '#fff',
            letterSpacing: '-0.5px',
          }}
        >
          Welcome back 🎯
        </div>
        <div
          style={{
            fontSize: 13,
            color: 'rgba(255,255,255,0.38)',
            marginTop: 3,
          }}
        >
          Ready to throw?
        </div>
      </div>

      {activeGame && (
        <button
          onClick={onResume}
          style={{
            width: '100%',
            padding: '16px 20px',
            borderRadius: 20,
            border: '1px solid rgba(45,212,191,0.3)',
            cursor: 'pointer',
            textAlign: 'left',
            background:
              'linear-gradient(135deg,rgba(45,212,191,0.15),rgba(45,212,191,0.06))',
            backdropFilter: 'blur(12px)',
            boxShadow: '0 0 30px rgba(45,212,191,0.12)',
            transition: 'all 0.2s',
            fontFamily: "'Plus Jakarta Sans',sans-serif",
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: '#2dd4bf',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  marginBottom: 4,
                }}
              >
                Game in progress
              </div>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#fff' }}>
                {activeGame.mode === 'x01'
                  ? `${activeGame.startScore}`
                  : activeGame.mode === 'cricket'
                  ? 'Cricket'
                  : 'Around the Clock'}
                {' · '}
                {activeGame.vsLocal
                  ? activeGame.p2name || 'Player 2'
                  : AI_LEVELS[activeGame.aiLevel].name}
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                color: '#2dd4bf',
                fontWeight: 700,
                fontSize: 14,
              }}
            >
              Resume <ChevronRight size={18} />
            </div>
          </div>
        </button>
      )}

      <Card style={{ padding: 20 }}>
        <SectionTitle>Your Stats</SectionTitle>
        <div
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}
        >
          {stats.map((s) => (
            <Stat
              key={s.label}
              label={s.label}
              value={s.value}
              sub={s.sub}
              color={s.color}
            />
          ))}
        </div>
      </Card>

      {recentMatches.length > 0 && (
        <Card style={{ padding: 20 }}>
          <SectionTitle>Recent Matches</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            {recentMatches.map((m, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '9px 12px',
                  borderRadius: 12,
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 16 }}>
                    {m.winner === 0 ? '🏆' : '💀'}
                  </span>
                  <div>
                    <div
                      style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}
                    >
                      {m.mode === 'x01'
                        ? `${m.startScore}`
                        : m.mode === 'cricket'
                        ? 'Cricket'
                        : 'ATC'}
                    </div>
                    <div
                      style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)' }}
                    >
                      {m.vsLocal
                        ? m.p2name || 'Local'
                        : AI_LEVELS[m.aiLevel ?? 0]?.name ?? 'AI'}
                    </div>
                  </div>
                </div>
                <Tag
                  color={
                    m.winner === 0
                      ? 'rgba(45,212,191,0.12)'
                      : 'rgba(248,113,113,0.12)'
                  }
                  textColor={m.winner === 0 ? '#2dd4bf' : '#f87171'}
                >
                  {m.winner === 0 ? 'WIN' : 'LOSS'}
                </Tag>
              </div>
            ))}
          </div>
        </Card>
      )}

      {!activeGame && profile.totalGames === 0 && (
        <button
          onClick={onNavigatePlay}
          style={{
            width: '100%',
            padding: '20px',
            borderRadius: 22,
            border: 'none',
            cursor: 'pointer',
            background: 'var(--grad-main)',
            fontFamily: "'Plus Jakarta Sans',sans-serif",
            fontWeight: 800,
            fontSize: 17,
            color: '#000',
            boxShadow: 'var(--glow-teal)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
          }}
        >
          <Target size={20} /> Start your first game
        </button>
      )}
    </div>
  );
}

/* ── TAB PLAY ── */
interface TabPlayProps {
  cfg: GameConfig;
  setCfg: React.Dispatch<React.SetStateAction<GameConfig>>;
  onStartGame: (mode: string, vsLocal: boolean, p2name: string) => void;
  activeGame: ActiveGame | null;
  onResume: () => void;
}
function TabPlay({
  cfg,
  setCfg,
  onStartGame,
  activeGame,
  onResume,
}: TabPlayProps) {
  const [vsLocal, setVsLocal] = useState(false);
  const [p2name, setP2name] = useState('Player 2');
  const lvl = AI_LEVELS[cfg.aiLevel];

  return (
    <div
      className="fade-up"
      style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
    >
      <div style={{ padding: '8px 0 4px' }}>
        <div style={{ fontSize: 22, fontWeight: 800, color: '#fff' }}>
          New Game
        </div>
        <div
          style={{
            fontSize: 12,
            color: 'rgba(255,255,255,0.35)',
            marginTop: 2,
          }}
        >
          Configure and play
        </div>
      </div>

      {activeGame && (
        <button
          onClick={onResume}
          style={{
            width: '100%',
            padding: '12px 18px',
            borderRadius: 999,
            border: '1px solid rgba(45,212,191,0.3)',
            background: 'rgba(45,212,191,0.08)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontFamily: "'Plus Jakarta Sans',sans-serif",
            color: '#2dd4bf',
            fontWeight: 700,
            fontSize: 14,
          }}
        >
          <RotateCcw size={16} /> Resume current game
        </button>
      )}

      {/* VS Toggle */}
      <Card style={{ padding: 6 }}>
        <div
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}
        >
          {(
            [
              { label: 'VS Computer', Icon: Monitor, v: false },
              { label: 'VS Friend', Icon: Users, v: true },
            ] as const
          ).map((opt) => (
            <button
              key={opt.label}
              onClick={() => setVsLocal(opt.v)}
              style={{
                padding: '12px 8px',
                borderRadius: 16,
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                fontFamily: "'Plus Jakarta Sans',sans-serif",
                fontWeight: 700,
                fontSize: 13,
                transition: 'all 0.18s',
                background:
                  vsLocal === opt.v
                    ? opt.v
                      ? 'linear-gradient(135deg,rgba(244,114,182,0.2),rgba(167,139,250,0.15))'
                      : 'linear-gradient(135deg,rgba(45,212,191,0.18),rgba(45,212,191,0.08))'
                    : 'transparent',
                color:
                  vsLocal === opt.v
                    ? opt.v
                      ? '#f472b6'
                      : '#2dd4bf'
                    : 'rgba(255,255,255,0.38)',
                boxShadow:
                  vsLocal === opt.v
                    ? opt.v
                      ? '0 0 18px rgba(244,114,182,0.2)'
                      : '0 0 18px rgba(45,212,191,0.15)'
                    : 'none',
              }}
            >
              <opt.Icon size={15} />
              {opt.label}
            </button>
          ))}
        </div>
      </Card>

      {!vsLocal && (
        <Card style={{ padding: 20 }}>
          <SectionTitle>AI Difficulty</SectionTitle>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 7,
              marginBottom: 12,
            }}
          >
            {AI_LEVELS.map((l, i) => (
              <button
                key={i}
                onClick={() => setCfg((c) => ({ ...c, aiLevel: i }))}
                style={{
                  padding: '7px 15px',
                  borderRadius: 999,
                  border: 'none',
                  cursor: 'pointer',
                  background:
                    cfg.aiLevel === i ? l.grad : 'rgba(255,255,255,0.05)',
                  color: cfg.aiLevel === i ? '#000' : 'rgba(255,255,255,0.5)',
                  fontFamily: "'Plus Jakarta Sans',sans-serif",
                  fontWeight: 700,
                  fontSize: 12,
                  boxShadow: cfg.aiLevel === i ? `0 0 14px ${l.glow}` : 'none',
                  transition: 'all 0.18s',
                }}
              >
                {l.name}
              </button>
            ))}
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '10px 14px',
              borderRadius: 12,
              background: 'rgba(255,255,255,0.03)',
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: lvl.color,
                boxShadow: `0 0 8px ${lvl.glow}`,
              }}
            />
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)' }}>
              {lvl.name} ·{' '}
              <span style={{ color: '#fff', fontWeight: 700 }}>
                {lvl.ppd} PPD
              </span>{' '}
              · {Math.round(lvl.accuracy * 100)}% accuracy
            </span>
          </div>
        </Card>
      )}

      {vsLocal && (
        <Card style={{ padding: 20 }}>
          <SectionTitle>Player 2 Name</SectionTitle>
          <input
            value={p2name}
            onChange={(e) => setP2name(e.target.value)}
            placeholder="Player 2"
            style={{
              width: '100%',
              padding: '12px 16px',
              borderRadius: 14,
              border: '1px solid rgba(255,255,255,0.12)',
              background: 'rgba(255,255,255,0.05)',
              color: '#fff',
              fontSize: 16,
              fontWeight: 600,
              fontFamily: "'Plus Jakarta Sans',sans-serif",
              outline: 'none',
              backdropFilter: 'blur(8px)',
            }}
          />
        </Card>
      )}

      {/* X01 */}
      <Card style={{ padding: 20 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            marginBottom: 14,
          }}
        >
          <span style={{ fontSize: 20 }}>🎯</span>
          <div>
            <div style={{ fontSize: 16, fontWeight: 800, color: '#fff' }}>
              X01
            </div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.38)' }}>
              Classic countdown game
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 7, marginBottom: 10 }}>
          {[301, 501].map((s) => (
            <button
              key={s}
              onClick={() => setCfg((c) => ({ ...c, start: s }))}
              style={{
                flex: 1,
                padding: '11px 0',
                borderRadius: 999,
                border: 'none',
                cursor: 'pointer',
                background:
                  cfg.start === s
                    ? 'var(--grad-main)'
                    : 'rgba(255,255,255,0.05)',
                color: cfg.start === s ? '#000' : 'rgba(255,255,255,0.5)',
                fontFamily: "'Plus Jakarta Sans',sans-serif",
                fontWeight: 700,
                fontSize: 15,
                boxShadow: cfg.start === s ? 'var(--glow-teal)' : 'none',
                transition: 'all 0.18s',
              }}
            >
              {s}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 7, marginBottom: 14 }}>
          {(
            [
              { l: 'Straight', v: false },
              { l: 'Double Out', v: true },
            ] as const
          ).map((o) => (
            <button
              key={o.l}
              onClick={() => setCfg((c) => ({ ...c, doubleOut: o.v }))}
              style={{
                flex: 1,
                padding: '9px 0',
                borderRadius: 999,
                cursor: 'pointer',
                background:
                  cfg.doubleOut === o.v
                    ? 'rgba(45,212,191,0.13)'
                    : 'rgba(255,255,255,0.04)',
                color:
                  cfg.doubleOut === o.v ? '#2dd4bf' : 'rgba(255,255,255,0.38)',
                border: `1px solid ${
                  cfg.doubleOut === o.v
                    ? 'rgba(45,212,191,0.32)'
                    : 'rgba(255,255,255,0.08)'
                }`,
                fontFamily: "'Plus Jakarta Sans',sans-serif",
                fontWeight: 600,
                fontSize: 12,
                transition: 'all 0.18s',
              }}
            >
              {o.l}
            </button>
          ))}
        </div>
        <PillBtn
          onClick={() => onStartGame('x01', vsLocal, p2name)}
          style={{ width: '100%', padding: '15px 0', fontSize: 15 }}
        >
          Play {cfg.start} →
        </PillBtn>
      </Card>

      {/* Cricket */}
      <button
        onClick={() => onStartGame('cricket', vsLocal, p2name)}
        style={{
          width: '100%',
          padding: '18px 20px',
          borderRadius: 22,
          border: '1px solid rgba(167,139,250,0.22)',
          background: 'rgba(167,139,250,0.07)',
          backdropFilter: 'blur(12px)',
          cursor: 'pointer',
          textAlign: 'left',
          fontFamily: "'Plus Jakarta Sans',sans-serif",
          transition: 'all 0.2s',
        }}
        onMouseEnter={(e) =>
          ((e.currentTarget as HTMLButtonElement).style.background =
            'rgba(167,139,250,0.13)')
        }
        onMouseLeave={(e) =>
          ((e.currentTarget as HTMLButtonElement).style.background =
            'rgba(167,139,250,0.07)')
        }
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 22 }}>🏏</span>
            <div>
              <div style={{ fontSize: 16, fontWeight: 800, color: '#fff' }}>
                Cricket
              </div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.38)' }}>
                15 → 20 + Bullseye
              </div>
            </div>
          </div>
          <ChevronRight size={18} color="rgba(167,139,250,0.6)" />
        </div>
      </button>

      {/* ATC */}
      <button
        onClick={() => onStartGame('atc', vsLocal, p2name)}
        style={{
          width: '100%',
          padding: '18px 20px',
          borderRadius: 22,
          border: '1px solid rgba(251,191,36,0.18)',
          background: 'rgba(251,191,36,0.06)',
          backdropFilter: 'blur(12px)',
          cursor: 'pointer',
          textAlign: 'left',
          fontFamily: "'Plus Jakarta Sans',sans-serif",
          transition: 'all 0.2s',
        }}
        onMouseEnter={(e) =>
          ((e.currentTarget as HTMLButtonElement).style.background =
            'rgba(251,191,36,0.11)')
        }
        onMouseLeave={(e) =>
          ((e.currentTarget as HTMLButtonElement).style.background =
            'rgba(251,191,36,0.06)')
        }
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 22 }}>🕐</span>
            <div>
              <div style={{ fontSize: 16, fontWeight: 800, color: '#fff' }}>
                Around the Clock
              </div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.38)' }}>
                1 → 20 → Bull
              </div>
            </div>
          </div>
          <ChevronRight size={18} color="rgba(251,191,36,0.5)" />
        </div>
      </button>
    </div>
  );
}

/* ── TAB PROFILE ── */
interface TabProfileProps {
  profile: Profile;
  onReset: () => void;
}
function TabProfile({ profile, onReset }: TabProfileProps) {
  const avgPpd =
    profile.totalDarts > 0
      ? Math.round((profile.totalScore / profile.totalDarts) * 3 * 10) / 10
      : 0;
  const winRate =
    profile.totalGames > 0
      ? Math.round((profile.totalWins / profile.totalGames) * 100)
      : 0;
  const doubleRate =
    profile.doubleAttempts > 0
      ? Math.round((profile.doubleHits / profile.doubleAttempts) * 100)
      : 0;
  const last10 = profile.matchHistory.slice(-10).reverse();
  const modeCount: Record<string, number> = { x01: 0, cricket: 0, atc: 0 };
  profile.matchHistory.forEach((m) => {
    if (modeCount[m.mode] !== undefined) modeCount[m.mode]++;
  });

  const perfStats: Array<{
    label: string;
    value: string | number;
    color: string;
  }> = [
    { label: 'Avg PPD', value: avgPpd, color: '#2dd4bf' },
    { label: 'Win Rate', value: `${winRate}%`, color: '#a78bfa' },
    { label: 'Total 180s', value: profile.total180s, color: '#fbbf24' },
    {
      label: 'Best Checkout',
      value: profile.bestCheckout || '—',
      color: '#f472b6',
    },
  ];
  const dblStats: Array<{
    label: string;
    value: string | number;
    color: string;
  }> = [
    { label: 'Attempts', value: profile.doubleAttempts, color: '#60a5fa' },
    { label: 'Hits', value: profile.doubleHits, color: '#34d399' },
    { label: 'Rate', value: `${doubleRate}%`, color: '#f472b6' },
  ];
  const modeStats = [
    { label: 'X01', key: 'x01', color: '#2dd4bf', emoji: '🎯' },
    { label: 'Cricket', key: 'cricket', color: '#a78bfa', emoji: '🏏' },
    { label: 'Around the Clock', key: 'atc', color: '#fbbf24', emoji: '🕐' },
  ];

  return (
    <div
      className="fade-up"
      style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
    >
      <div
        style={{
          padding: '8px 0 4px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#fff' }}>
            Profile
          </div>
          <div
            style={{
              fontSize: 12,
              color: 'rgba(255,255,255,0.35)',
              marginTop: 2,
            }}
          >
            {profile.totalGames} games · saved locally
          </div>
        </div>
        <PillBtn
          outline
          small
          danger
          onClick={onReset}
          style={{ fontSize: 11 }}
        >
          Reset
        </PillBtn>
      </div>

      <Card style={{ padding: 20 }}>
        <SectionTitle>Performance</SectionTitle>
        <div
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}
        >
          {perfStats.map((s) => (
            <Stat
              key={s.label}
              label={s.label}
              value={s.value}
              color={s.color}
            />
          ))}
        </div>
      </Card>

      <Card style={{ padding: 20 }}>
        <SectionTitle>Doubles</SectionTitle>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: 14,
          }}
        >
          {dblStats.map((s) => (
            <Stat
              key={s.label}
              label={s.label}
              value={s.value}
              color={s.color}
            />
          ))}
        </div>
        <div
          style={{
            marginTop: 12,
            height: 6,
            borderRadius: 999,
            background: 'rgba(255,255,255,0.07)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              borderRadius: 999,
              width: `${doubleRate}%`,
              background: 'var(--grad-violet)',
              transition: 'width 0.6s ease',
            }}
          />
        </div>
      </Card>

      <Card style={{ padding: 20 }}>
        <SectionTitle>Games by Mode</SectionTitle>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {modeStats.map((m) => {
            const count = modeCount[m.key] ?? 0;
            const pct = profile.totalGames
              ? Math.round((count / profile.totalGames) * 100)
              : 0;
            return (
              <div key={m.key}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 5,
                  }}
                >
                  <span
                    style={{
                      fontSize: 13,
                      color: 'rgba(255,255,255,0.6)',
                      fontWeight: 600,
                    }}
                  >
                    {m.emoji} {m.label}
                  </span>
                  <span
                    style={{ fontSize: 13, color: '#fff', fontWeight: 700 }}
                  >
                    {count}
                  </span>
                </div>
                <div
                  style={{
                    height: 4,
                    borderRadius: 999,
                    background: 'rgba(255,255,255,0.06)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      height: '100%',
                      borderRadius: 999,
                      width: `${pct}%`,
                      background: m.color,
                      transition: 'width 0.5s ease',
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {last10.length > 0 && (
        <Card style={{ padding: 20 }}>
          <SectionTitle>Last 10 Matches</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {last10.map((m, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 13px',
                  borderRadius: 13,
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 18 }}>
                    {m.winner === 0 ? '🏆' : '💀'}
                  </span>
                  <div>
                    <div
                      style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}
                    >
                      {m.mode === 'x01'
                        ? `${m.startScore} · ${
                            m.doubleOut ? 'Double' : 'Straight'
                          }`
                        : m.mode === 'cricket'
                        ? 'Cricket'
                        : 'ATC'}
                    </div>
                    <div
                      style={{ fontSize: 11, color: 'rgba(255,255,255,0.32)' }}
                    >
                      vs{' '}
                      {m.vsLocal
                        ? m.p2name || 'Local'
                        : AI_LEVELS[m.aiLevel ?? 0]?.name ?? ''}
                    </div>
                  </div>
                </div>
                <Tag
                  color={
                    m.winner === 0
                      ? 'rgba(45,212,191,0.12)'
                      : 'rgba(248,113,113,0.12)'
                  }
                  textColor={m.winner === 0 ? '#2dd4bf' : '#f87171'}
                  style={{ fontSize: 10 }}
                >
                  {m.winner === 0 ? 'WIN' : 'LOSS'}
                </Tag>
              </div>
            ))}
          </div>
        </Card>
      )}

      {last10.length === 0 && (
        <div
          style={{
            textAlign: 'center',
            padding: '32px 20px',
            color: 'rgba(255,255,255,0.25)',
            fontSize: 14,
          }}
        >
          No match history yet.
          <br />
          Play a game to see your stats!
        </div>
      )}
    </div>
  );
}

/* ── BOTTOM NAV ── */
interface BottomNavProps {
  tab: string;
  setTab: (t: string) => void;
  hasActiveGame: boolean;
}
function BottomNav({ tab, setTab, hasActiveGame }: BottomNavProps) {
  const tabs = [
    { id: 'home', label: 'Home', Icon: Home },
    { id: 'play', label: 'Play', Icon: Target },
    { id: 'profile', label: 'Profile', Icon: User },
  ];
  return (
    <div
      style={{
        position: 'fixed',
        bottom: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: 420,
        zIndex: 200,
        padding: '0 12px 10px',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3,1fr)',
          background: 'rgba(8,8,8,0.78)',
          backdropFilter: 'blur(28px)',
          WebkitBackdropFilter: 'blur(28px)',
          border: '1px solid rgba(255,255,255,0.10)',
          borderRadius: 26,
          padding: '8px 6px',
          boxShadow:
            '0 -4px 40px rgba(0,0,0,0.6), 0 0 0 0.5px rgba(255,255,255,0.06)',
        }}
      >
        {tabs.map(({ id, label, Icon }) => {
          const active = tab === id;
          const isPlay = id === 'play';
          const acColor = isPlay ? '#2dd4bf' : '#fff';
          return (
            <button
              key={id}
              onClick={() => setTab(id)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 4,
                padding: '9px 6px 7px',
                borderRadius: 20,
                border: 'none',
                cursor: 'pointer',
                fontFamily: "'Plus Jakarta Sans',sans-serif",
                position: 'relative',
                background: active
                  ? isPlay
                    ? 'linear-gradient(135deg,rgba(45,212,191,0.18),rgba(45,212,191,0.08))'
                    : 'rgba(255,255,255,0.07)'
                  : 'transparent',
                transition: 'all 0.22s ease',
              }}
            >
              {isPlay && hasActiveGame && (
                <div
                  style={{
                    position: 'absolute',
                    top: 8,
                    right: 'calc(50% - 14px)',
                    width: 7,
                    height: 7,
                    borderRadius: '50%',
                    background: '#2dd4bf',
                    boxShadow: '0 0 8px #2dd4bf',
                    border: '1.5px solid #000',
                  }}
                />
              )}
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 10,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: active
                    ? isPlay
                      ? 'linear-gradient(135deg,#99f6e4,#2dd4bf)'
                      : 'rgba(255,255,255,0.12)'
                    : 'transparent',
                  boxShadow:
                    active && isPlay ? '0 0 16px rgba(45,212,191,0.5)' : 'none',
                  transition: 'all 0.22s',
                }}
              >
                <Icon
                  size={16}
                  color={
                    active
                      ? isPlay
                        ? '#000'
                        : acColor
                      : 'rgba(255,255,255,0.38)'
                  }
                  strokeWidth={active ? 2.5 : 2}
                />
              </div>
              <span
                style={{
                  fontSize: 10,
                  fontWeight: active ? 700 : 500,
                  color: active
                    ? isPlay
                      ? '#2dd4bf'
                      : 'rgba(255,255,255,0.85)'
                    : 'rgba(255,255,255,0.35)',
                  letterSpacing: '0.03em',
                  transition: 'all 0.22s',
                }}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ── ROOT APP ── */
export default function ApexDartsUltimate() {
  const [tab, setTab] = useState('home');
  const [screen, setScreen] = useState<'tabs' | 'game'>('tabs');
  const [gameMode, setGameMode] = useState<string | null>(null);
  const [gameVsLocal, setGameVsLocal] = useState(false);
  const [gameP2, setGameP2] = useState('Player 2');
  const [cfg, setCfg] = useState<GameConfig>({
    start: 501,
    doubleOut: true,
    aiLevel: 2,
  });
  const [profile, setProfile] = useState<Profile>(loadProfile);
  const [activeGame, setActiveGame] = useState<ActiveGame | null>(null);

  useEffect(() => {
    window.speechSynthesis?.getVoices();
  }, []);
  useEffect(() => {
    saveProfile(profile);
  }, [profile]);

  const startGame = (mode: string, vsLocal: boolean, p2name: string) => {
    setGameMode(mode);
    setGameVsLocal(vsLocal);
    setGameP2(p2name || 'Player 2');
    setActiveGame({
      mode,
      vsLocal,
      p2name: p2name || 'Player 2',
      aiLevel: cfg.aiLevel,
      startScore: cfg.start,
      doubleOut: cfg.doubleOut,
    });
    setScreen('game');
  };

  const onGameEnd = (result: MatchRecord) => {
    setProfile((p) => {
      const m: MatchRecord = { ...result, date: Date.now() };
      return {
        ...p,
        totalGames: p.totalGames + 1,
        totalWins: p.totalWins + (result.winner === 0 ? 1 : 0),
        matchHistory: [...p.matchHistory, m].slice(-50),
      };
    });
    setActiveGame(null);
  };

  const backToMenu = () => {
    setScreen('tabs');
    setActiveGame(null);
  };
  const resumeGame = () => setScreen('game');
  const resetProfile = () => {
    if (window.confirm('Reset all stats and history?')) {
      const p = { ...DEFAULT_PROFILE };
      setProfile(p);
      saveProfile(p);
    }
  };

  return (
    <div
      style={{
        height: '100%',
        background: '#000',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <G />
      {/* Atmospherics */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 0,
          background:
            'radial-gradient(ellipse 80% 55% at -8% -5%, rgba(76,20,120,0.4) 0%, transparent 58%)',
        }}
      />
      <div
        style={{
          position: 'fixed',
          bottom: -60,
          right: -40,
          width: 280,
          height: 280,
          pointerEvents: 'none',
          zIndex: 0,
          background:
            'radial-gradient(circle, rgba(45,212,191,0.07) 0%, transparent 70%)',
          borderRadius: '50%',
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: 420,
          margin: '0 auto',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '20px 20px 0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 10,
                background: 'var(--grad-main)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: 'var(--glow-teal)',
              }}
            >
              <Target size={18} color="#000" strokeWidth={2.5} />
            </div>
            <div>
              <div
                style={{
                  fontSize: 17,
                  fontWeight: 800,
                  color: '#fff',
                  letterSpacing: '-0.3px',
                  lineHeight: 1,
                }}
              >
                Apex Darts
              </div>
              <div
                style={{
                  fontSize: 9,
                  fontWeight: 700,
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  background: 'var(--grad-main)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                ULTIMATE
              </div>
            </div>
          </div>
          {screen === 'game' && (
            <button
              onClick={backToMenu}
              style={{
                padding: '7px 14px',
                borderRadius: 999,
                border: '1px solid rgba(248,113,113,0.25)',
                background: 'rgba(248,113,113,0.08)',
                color: '#f87171',
                fontFamily: "'Plus Jakarta Sans',sans-serif",
                fontWeight: 700,
                fontSize: 12,
                cursor: 'pointer',
              }}
            >
              ✕ Exit
            </button>
          )}
        </div>

        <div
          style={{
            margin: '14px 20px 0',
            height: '0.5px',
            background:
              'linear-gradient(90deg,transparent,rgba(255,255,255,0.08),transparent)',
            flexShrink: 0,
          }}
        />

        {/* Content */}
        {screen === 'tabs' && (
          <div className="tab-content" key={tab}>
            {tab === 'home' && (
              <TabHome
                profile={profile}
                activeGame={activeGame}
                onResume={resumeGame}
                onNavigatePlay={() => setTab('play')}
              />
            )}
            {tab === 'play' && (
              <TabPlay
                cfg={cfg}
                setCfg={setCfg}
                onStartGame={startGame}
                activeGame={activeGame}
                onResume={resumeGame}
              />
            )}
            {tab === 'profile' && (
              <TabProfile profile={profile} onReset={resetProfile} />
            )}
          </div>
        )}

        {screen === 'game' && gameMode && (
          <div className="tab-content slide-up">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 7,
                marginBottom: 14,
              }}
            >
              <Tag color="rgba(45,212,191,0.1)" textColor="#2dd4bf">
                {gameMode === 'x01'
                  ? `${cfg.start} · ${cfg.doubleOut ? 'Double' : 'Straight'}`
                  : gameMode === 'cricket'
                  ? 'Cricket'
                  : 'Around the Clock'}
              </Tag>
              <Tag>
                {gameVsLocal ? '👥 Local' : `🤖 ${AI_LEVELS[cfg.aiLevel].name}`}
              </Tag>
            </div>
            {gameMode === 'x01' && (
              <Game501
                startScore={cfg.start}
                doubleOut={cfg.doubleOut}
                aiLevel={cfg.aiLevel}
                vsLocal={gameVsLocal}
                p2name={gameP2}
                onBack={backToMenu}
                onGameEnd={onGameEnd}
              />
            )}
            {gameMode === 'cricket' && (
              <GameCricket
                aiLevel={cfg.aiLevel}
                vsLocal={gameVsLocal}
                p2name={gameP2}
                onBack={backToMenu}
                onGameEnd={onGameEnd}
              />
            )}
            {gameMode === 'atc' && (
              <GameATC
                aiLevel={cfg.aiLevel}
                vsLocal={gameVsLocal}
                p2name={gameP2}
                onBack={backToMenu}
                onGameEnd={onGameEnd}
              />
            )}
          </div>
        )}

        {screen === 'tabs' && (
          <BottomNav tab={tab} setTab={setTab} hasActiveGame={!!activeGame} />
        )}
      </div>
    </div>
  );
}
