import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {C, FONT, SHOTS, beatF} from './theme';
import {Caption, LogoMark, clamp, popIn, smooth} from './ui';

export const HOME = {
  from: SHOTS.home.from, // 351
  word2: SHOTS.home.from, // 351 "סוגרים."
  word3: SHOTS.home.from + beatF(1), // "נגמר."
  badge: SHOTS.home.from + beatF(1) + 4,
};

export const HomeScene: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [HOME.from, SHOTS.end.from], [1.12, 1.0], clamp);
  const badge = popIn(f, HOME.badge, 14);
  return (
    <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
      <Img src={staticFile('img/home.jpg')} style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', objectPosition: '30% 50%', transform: `scale(${z})`}} />
      <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.bg} 0%, rgba(243,246,252,0.92) 28%, rgba(243,246,252,0) 52%)`}} />
      <Caption
        color={C.navy}
        words={[
          {t: 'בוחרים.', color: C.blue, at: HOME.from - 40},
          {t: 'סוגרים.', at: HOME.word2},
          {t: 'נגמר.', color: C.orange, at: HOME.word3},
        ]}
      />
      <div style={{position: 'absolute', bottom: 470, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <div
          style={{
            opacity: badge.o,
            transform: `scale(${badge.p})`,
            direction: 'rtl',
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 44,
            color: '#fff',
            background: C.green,
            padding: '20px 44px',
            borderRadius: 60,
            boxShadow: '0 20px 40px rgba(23,178,106,0.35)',
          }}
        >
          ✓ תוקן · ★ 5.0
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Badge: React.FC<{top: string; name: string}> = ({top, name}) => (
  <div style={{background: '#000', color: '#fff', borderRadius: 22, padding: '14px 32px', fontFamily: FONT, direction: 'ltr', border: '2px solid rgba(255,255,255,0.35)', minWidth: 250}}>
    <div style={{fontSize: 20, fontWeight: 500, opacity: 0.8}}>{top}</div>
    <div style={{fontSize: 36, fontWeight: 700, marginTop: -4}}>{name}</div>
  </div>
);

export const EndCard: React.FC = () => {
  const f = useCurrentFrame();
  const land = SHOTS.logoLand; // 410
  // logo drops in and lands on the beat (overshoot y1>1)
  const lp = interpolate(f, [SHOTS.end.from, land], [0, 1], {...clamp});
  const ly = (1 - lp * lp) * -700;
  const squash = interpolate(f, [land, land + 4, land + 12], [0.82, 1.06, 1], clamp);
  const word = popIn(f, land + 4, 14);
  const tag = smooth(f, land + 10, land + 22);
  const cta = popIn(f, land + 16, 14);
  const glow = interpolate(f, [land, land + 20], [0.9, 0.35], clamp);
  const bg = smooth(f, SHOTS.end.from, SHOTS.end.from + 8);
  return (
    <AbsoluteFill style={{background: `radial-gradient(90% 60% at 50% 40%, #2A5BF0 0%, ${C.navy} 75%)`, opacity: bg}}>
      <div style={{position: 'absolute', left: 540 - 400, top: 640 - 400, width: 800, height: 800, borderRadius: '50%', background: `radial-gradient(closest-side, rgba(120,160,255,${glow}), rgba(120,160,255,0))`}} />
      <div style={{position: 'absolute', top: 470, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <div style={{transform: `translateY(${ly}px) scale(${squash}, ${2 - squash})`, transformOrigin: '50% 100%', filter: 'drop-shadow(0 30px 50px rgba(0,0,0,0.35))'}}>
          <LogoMark size={260} />
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          top: 770,
          left: 0,
          right: 0,
          textAlign: 'center',
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: 190,
          color: '#fff',
          letterSpacing: -4,
          opacity: word.o,
          transform: `scale(${0.8 + 0.2 * word.p})`,
        }}
      >
        קשר
      </div>
      <div
        style={{
          position: 'absolute',
          top: 1020,
          left: 90,
          right: 90,
          textAlign: 'center',
          direction: 'rtl',
          fontFamily: FONT,
          fontWeight: 600,
          fontSize: 54,
          lineHeight: 1.3,
          color: '#DCE6FF',
          opacity: tag,
          transform: `translateY(${(1 - tag) * 24}px)`,
        }}
      >
        בעל המקצוע הנכון,
        <br />
        דרך <span style={{color: C.orange, fontWeight: 800}}>האנשים שאתם סומכים עליהם</span>
      </div>
      <div style={{position: 'absolute', top: 1250, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30, opacity: cta.o, transform: `scale(${0.85 + 0.15 * cta.p})`}}>
        <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 50, color: C.navy, background: C.orange, padding: '22px 70px', borderRadius: 60, direction: 'rtl', boxShadow: '0 18px 40px rgba(255,138,61,0.4)'}}>
          הורידו עכשיו — חינם
        </div>
        <div style={{display: 'flex', gap: 24}}>
          <Badge top="Download on the" name="App Store" />
          <Badge top="GET IT ON" name="Google Play" />
        </div>
      </div>
    </AbsoluteFill>
  );
};
