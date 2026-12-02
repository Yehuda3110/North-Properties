import React from 'react';
import {interpolate, useCurrentFrame, Easing} from 'remotion';
import {C, FONT, EASE_OUT_BACK, EASE_SMOOTH} from './theme';

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const LogoMark: React.FC<{size: number}> = ({size}) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <defs>
      <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#4C82FF" />
        <stop offset="1" stopColor={C.blueDeep} />
      </linearGradient>
    </defs>
    <rect x="0" y="0" width="100" height="100" rx="26" fill="url(#lg)" />
    {/* two linked rings = connection */}
    <circle cx="39" cy="52" r="17" fill="none" stroke="#fff" strokeWidth="9" />
    <circle cx="61" cy="48" r="17" fill="none" stroke={C.orange} strokeWidth="9" />
    {/* re-draw the white ring segment on top to make them interlock */}
    <path d="M 52 37 A 17 17 0 0 1 55 62" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="butt" />
  </svg>
);

// Big headline caption, words pop in one by one (RTL).
export const Caption: React.FC<{
  words: {t: string; color?: string; at: number}[];
  color: string;
  size?: number;
  y?: number;
}> = ({words, color, size = 84, y = 270}) => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        position: 'absolute',
        top: y,
        left: 60,
        right: 60,
        direction: 'rtl',
        textAlign: 'center',
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: size,
        lineHeight: 1.12,
        color,
        letterSpacing: -1,
      }}
    >
      {words.map((w, i) => {
        const p = interpolate(f, [w.at, w.at + 12], [0, 1], {...clamp, easing: EASE_OUT_BACK});
        const o = interpolate(f, [w.at, w.at + 6], [0, 1], clamp);
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              marginInline: size * 0.13,
              opacity: o,
              transform: `translateY(${(1 - p) * 40}px) scale(${0.85 + 0.15 * p})`,
              color: w.color ?? color,
            }}
          >
            {w.t}
          </span>
        );
      })}
    </div>
  );
};

export const Avatar: React.FC<{letter: string; bg: string; size: number; ring?: string}> = ({
  letter,
  bg,
  size,
  ring = '#fff',
}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: '50%',
      background: bg,
      border: `${Math.max(3, size * 0.06)}px solid ${ring}`,
      boxSizing: 'border-box',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      fontFamily: FONT,
      fontWeight: 700,
      fontSize: size * 0.42,
      flexShrink: 0,
    }}
  >
    {letter}
  </div>
);

export const popIn = (f: number, at: number, dur = 14) => ({
  p: interpolate(f, [at, at + dur], [0, 1], {...clamp, easing: EASE_OUT_BACK}),
  o: interpolate(f, [at, at + 5], [0, 1], clamp),
});

export const smooth = (f: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(f, [a, b], [from, to], {...clamp, easing: EASE_SMOOTH});

export const linear = Easing.linear;
