import React from 'react';

const scenarioVariantRules = [
  ['Banking', 'bank'],
  ['Advance-Fee', 'gift'],
  ['Job', 'briefcase'],
  ['Tech Support', 'monitor'],
  ['Delivery', 'package'],
  ['Business Email', 'person'],
  ['Payment', 'card'],
  ['Credential', 'lock'],
  ['Government', 'court'],
  ['Social Engineering', 'heart'],
  ['Legitimate', 'check'],
];

const badgeVariants = {
  'first-steps': 'book',
  'eagle-eye': 'eye',
  detective: 'magnifier',
  'quiz-whiz': 'brain',
  'speed-demon': 'bolt',
  'url-master': 'chain',
  untouchable: 'flame',
  scholar: 'book',
  centurion: 'trophy',
  'night-owl': 'moon',
  devoted: 'gem',
  'red-flag-hunter': 'target',
};

const statVariants = {
  lessons: 'book',
  badges: 'medal',
  score: 'trophy',
  streak: 'bolt',
};

export function ScenarioIcon({ scenario, size = 54 }) {
  const match = scenarioVariantRules.find(([key]) => scenario.category?.includes(key));
  return <Illustration variant={match?.[1] || 'shield'} size={size} tone={scenario.isPhishing === false ? 'safe' : 'danger'} />;
}

export function BadgeIcon({ badge, locked = false, size = 58 }) {
  return <Illustration variant={locked ? 'lock' : badgeVariants[badge.id] || 'medal'} size={size} tone={locked ? 'muted' : 'accent'} />;
}

export function StatIcon({ type, size = 38 }) {
  return <Illustration variant={statVariants[type] || 'shield'} size={size} tone="stat" compact />;
}

export function AppLogo({ size = 24 }) {
  return <Illustration variant="shield-check" size={size} tone="logo" bare />;
}

function Illustration({ variant, size = 56, tone = 'accent', compact = false, bare = false }) {
  const className = bare ? 'svg-illustration svg-illustration--bare' : `svg-illustration svg-illustration--${tone}${compact ? ' svg-illustration--compact' : ''}`;
  return (
    <span className={className} style={{ width: size, height: size }}>
      <svg viewBox="0 0 72 72" aria-hidden="true" focusable="false">
        <IconShape variant={variant} />
      </svg>
    </span>
  );
}

function IconShape({ variant }) {
  if (variant === 'bank') {
    return (
      <>
        <circle cx="56" cy="18" r="8" fill="#fbbf24" stroke="#0f172a" strokeWidth="3" />
        <path d="M36 10 12 23h48L36 10Z" fill="#7dd3fc" stroke="#0f172a" strokeWidth="3" strokeLinejoin="round" />
        <path d="M18 27v24M30 27v24M42 27v24M54 27v24M14 56h44" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
        <path d="M20 23h32" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
      </>
    );
  }
  if (variant === 'gift') {
    return (
      <>
        <rect x="14" y="28" width="44" height="32" rx="5" fill="#f9a8d4" stroke="#0f172a" strokeWidth="3" />
        <path d="M36 28v32M14 39h44" stroke="#0f172a" strokeWidth="3" />
        <path d="M35 27c-9-1-14-5-13-10 1-6 10-5 14 11 4-16 13-17 14-11 1 5-4 9-13 10" fill="#a7f3d0" stroke="#0f172a" strokeWidth="3" strokeLinejoin="round" />
      </>
    );
  }
  if (variant === 'briefcase') {
    return (
      <>
        <rect x="13" y="25" width="46" height="31" rx="7" fill="#fdba74" stroke="#0f172a" strokeWidth="3" />
        <path d="M27 25v-7h18v7M13 37h46" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
        <rect x="31" y="34" width="10" height="8" rx="2" fill="#bfdbfe" stroke="#0f172a" strokeWidth="3" />
      </>
    );
  }
  if (variant === 'monitor') {
    return (
      <>
        <rect x="11" y="15" width="50" height="35" rx="7" fill="#bfdbfe" stroke="#0f172a" strokeWidth="3" />
        <path d="M27 59h18M36 50v9" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
        <path d="M24 32h11l-5 10 15-16H34l5-8-15 14Z" fill="#fb7185" stroke="#0f172a" strokeWidth="3" strokeLinejoin="round" />
      </>
    );
  }
  if (variant === 'package') {
    return (
      <>
        <path d="M14 24 36 12l22 12v27L36 62 14 51V24Z" fill="#fde68a" stroke="#0f172a" strokeWidth="3" strokeLinejoin="round" />
        <path d="M14 24 36 36l22-12M36 36v26M25 18l22 12" stroke="#0f172a" strokeWidth="3" strokeLinejoin="round" />
        <path d="M47 43h7" stroke="#fb7185" strokeWidth="4" strokeLinecap="round" />
      </>
    );
  }
  if (variant === 'person') {
    return (
      <>
        <rect x="13" y="18" width="46" height="38" rx="8" fill="#c4b5fd" stroke="#0f172a" strokeWidth="3" />
        <circle cx="29" cy="33" r="7" fill="#fde68a" stroke="#0f172a" strokeWidth="3" />
        <path d="M18 51c3-8 19-8 22 0M42 29h10M42 39h10" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
        <path d="M52 18l7-7" stroke="#fb7185" strokeWidth="4" strokeLinecap="round" />
      </>
    );
  }
  if (variant === 'card') {
    return (
      <>
        <rect x="10" y="20" width="52" height="34" rx="8" fill="#a7f3d0" stroke="#0f172a" strokeWidth="3" />
        <path d="M10 31h52M19 44h13" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
        <circle cx="49" cy="44" r="6" fill="#fb7185" stroke="#0f172a" strokeWidth="3" />
      </>
    );
  }
  if (variant === 'lock') {
    return (
      <>
        <rect x="18" y="31" width="36" height="28" rx="7" fill="#cbd5e1" stroke="#0f172a" strokeWidth="3" />
        <path d="M25 31v-8c0-7 5-12 11-12s11 5 11 12v8" fill="none" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
        <circle cx="36" cy="44" r="4" fill="#0f172a" />
      </>
    );
  }
  if (variant === 'court') {
    return (
      <>
        <path d="M36 10 13 23h46L36 10Z" fill="#c4b5fd" stroke="#0f172a" strokeWidth="3" strokeLinejoin="round" />
        <path d="M20 27v25M32 27v25M44 27v25M56 27v25M15 58h42" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
        <path d="M36 17v39" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
      </>
    );
  }
  if (variant === 'heart') {
    return (
      <>
        <path d="M36 58S13 44 13 27c0-8 6-13 13-13 5 0 8 3 10 7 2-4 5-7 10-7 7 0 13 5 13 13 0 17-23 31-23 31Z" fill="#fb7185" stroke="#0f172a" strokeWidth="3" />
        <path d="M27 35h18M36 26v18" stroke="#fff7ed" strokeWidth="4" strokeLinecap="round" />
      </>
    );
  }
  if (variant === 'check' || variant === 'shield-check') {
    return (
      <>
        <path d="M36 8 57 18v14c0 14-8 24-21 31-13-7-21-17-21-31V18L36 8Z" fill="#86efac" stroke="#0f172a" strokeWidth="3" />
        <path d="m26 36 7 7 15-17" fill="none" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="54" cy="17" r="7" fill="#38bdf8" stroke="#0f172a" strokeWidth="3" />
      </>
    );
  }
  if (variant === 'book') {
    return (
      <>
        <rect x="11" y="13" width="23" height="46" rx="5" fill="#93c5fd" stroke="#0f172a" strokeWidth="3" />
        <rect x="34" y="13" width="27" height="46" rx="5" fill="#a7f3d0" stroke="#0f172a" strokeWidth="3" />
        <path d="M34 16v42M18 27h10M18 37h10M41 27h13M41 37h10M41 47h13" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
      </>
    );
  }
  if (variant === 'eye') {
    return (
      <>
        <path d="M9 36s10-17 27-17 27 17 27 17-10 17-27 17S9 36 9 36Z" fill="#bfdbfe" stroke="#0f172a" strokeWidth="3" />
        <circle cx="36" cy="36" r="11" fill="#a78bfa" stroke="#0f172a" strokeWidth="3" />
        <circle cx="36" cy="36" r="4" fill="#0f172a" />
      </>
    );
  }
  if (variant === 'magnifier') {
    return (
      <>
        <circle cx="31" cy="31" r="18" fill="#bfdbfe" stroke="#0f172a" strokeWidth="3" />
        <path d="m45 45 13 13" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
        <path d="M24 32h14M31 25v14" stroke="#fb7185" strokeWidth="4" strokeLinecap="round" />
      </>
    );
  }
  if (variant === 'brain') {
    return (
      <>
        <path d="M22 18c-7 0-12 5-12 12 0 6 4 10 10 11v9c0 4 4 7 8 7h16c4 0 8-3 8-7v-9c6-1 10-5 10-11 0-7-5-12-12-12-3-6-9-9-14-7-5-2-11 1-14 7Z" fill="#c4b5fd" stroke="#0f172a" strokeWidth="3" />
        <path d="M28 31c0-5 4-8 8-8s8 3 8 7c0 7-8 7-8 13" fill="none" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
        <circle cx="36" cy="52" r="3" fill="#0f172a" />
      </>
    );
  }
  if (variant === 'bolt') {
    return (
      <>
        <circle cx="36" cy="36" r="25" fill="#fde68a" stroke="#0f172a" strokeWidth="3" />
        <path d="M39 28 28 43h10l-4 12 13-18H36l3-9Z" fill="#fb7185" stroke="#0f172a" strokeWidth="3" strokeLinejoin="round" />
      </>
    );
  }
  if (variant === 'chain') {
    return (
      <>
        <rect x="10" y="22" width="24" height="24" rx="9" fill="#bfdbfe" stroke="#0f172a" strokeWidth="3" transform="rotate(-15 22 34)" />
        <rect x="38" y="26" width="24" height="24" rx="9" fill="#a7f3d0" stroke="#0f172a" strokeWidth="3" transform="rotate(-15 50 38)" />
        <path d="M28 36h17" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
      </>
    );
  }
  if (variant === 'flame') {
    return (
      <>
        <path d="M37 62c13-5 18-14 16-25-1-8-7-14-13-21 1 9-4 12-8 16-1-7-5-12-10-16 1 11-8 17-8 29 0 12 10 20 23 17Z" fill="#fb7185" stroke="#0f172a" strokeWidth="3" />
        <path d="M36 56c6-3 8-8 7-13-1-4-4-7-7-11 0 5-3 7-6 10-1-4-3-7-6-9 1 7-4 10-4 17 0 6 7 10 16 6Z" fill="#fde68a" stroke="#0f172a" strokeWidth="3" />
      </>
    );
  }
  if (variant === 'trophy') {
    return (
      <>
        <path d="M24 14h24v14c0 11-5 18-12 18s-12-7-12-18V14Z" fill="#fbbf24" stroke="#0f172a" strokeWidth="3" />
        <path d="M24 20H12c0 11 5 17 14 18M48 20h12c0 11-5 17-14 18M36 46v11M25 58h22" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
        <path d="m36 21 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-6Z" fill="#fb7185" stroke="#0f172a" strokeWidth="2" />
      </>
    );
  }
  if (variant === 'moon') {
    return (
      <>
        <path d="M50 53c-19 5-34-9-29-29 2-7 6-12 12-15-4 16 8 28 24 24-1 8-4 15-7 20Z" fill="#c4b5fd" stroke="#0f172a" strokeWidth="3" />
        <path d="M50 12l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" fill="#fbbf24" stroke="#0f172a" strokeWidth="2" />
      </>
    );
  }
  if (variant === 'gem') {
    return (
      <>
        <path d="M17 19h38l9 14-28 30L8 33l9-14Z" fill="#a7f3d0" stroke="#0f172a" strokeWidth="3" strokeLinejoin="round" />
        <path d="M8 33h56M25 19l-5 14 16 30 16-30-5-14M20 33l16-14 16 14" stroke="#0f172a" strokeWidth="3" strokeLinejoin="round" />
      </>
    );
  }
  if (variant === 'target') {
    return (
      <>
        <circle cx="36" cy="36" r="25" fill="#fecdd3" stroke="#0f172a" strokeWidth="3" />
        <circle cx="36" cy="36" r="16" fill="#fff7ed" stroke="#0f172a" strokeWidth="3" />
        <circle cx="36" cy="36" r="7" fill="#fb7185" stroke="#0f172a" strokeWidth="3" />
        <path d="M49 23 60 12M54 12h6v6" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </>
    );
  }
  if (variant === 'medal') {
    return (
      <>
        <path d="M25 10h22l-7 20h-8L25 10Z" fill="#60a5fa" stroke="#0f172a" strokeWidth="3" />
        <circle cx="36" cy="43" r="17" fill="#fbbf24" stroke="#0f172a" strokeWidth="3" />
        <path d="m36 33 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-6Z" fill="#fb7185" stroke="#0f172a" strokeWidth="2" />
      </>
    );
  }
  return (
    <>
      <path d="M36 8 57 18v14c0 14-8 24-21 31-13-7-21-17-21-31V18L36 8Z" fill="#a7f3d0" stroke="#0f172a" strokeWidth="3" />
      <path d="M25 37h22" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
    </>
  );
}
