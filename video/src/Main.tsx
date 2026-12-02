import React, {useState} from 'react';
import {AbsoluteFill, Audio, Sequence, continueRender, delayRender, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {DURATION, SHOTS, beatF} from './theme';
import {Hook, DRIPS} from './Hook';
import {PhoneScene, PH} from './Phone';
import {HomeScene, EndCard, HOME} from './Outro';

// Load Heebo (Hebrew) before rendering any frame.
const useFont = () => {
  const [handle] = useState(() => delayRender('font'));
  React.useEffect(() => {
    const ff = new FontFace('Heebo', `url(${staticFile('fonts/Heebo.ttf')})`, {weight: '100 900'});
    ff.load()
      .then((l) => {
        document.fonts.add(l);
        continueRender(handle);
      })
      .catch(() => continueRender(handle));
  }, [handle]);
};

type Sfx = {from: number; src: string; volume: number; dur?: number; trim?: number; note: string};

// SFX pin table — every `from` is relative to a shot/beat constant.
export const SFX: Sfx[] = [
  ...DRIPS.map((d, i) => ({from: d, src: 'water-drop-cave', volume: 1.0 - i * 0.1, note: 'drop hits puddle'})),
  {from: 0, src: 'bass-hit-short', volume: 0.35, note: 'hook headline lands'},
  {from: PH.enter, src: 'whoosh-fast', volume: 0.45, note: 'phone flies up'},
  {from: PH.chip, src: 'switch-tap', volume: 0.5, note: 'select plumbing chip'},
  {from: PH.typeA, src: 'keyboard', volume: 0.45, dur: PH.typeB - PH.typeA + 2, note: 'typing the job'},
  {from: PH.press, src: 'switch-tap', volume: 0.65, note: 'press publish'},
  {from: PH.toOffers - 2, src: 'swoosh-quick', volume: 0.4, note: 'screen slide to offers'},
  {from: PH.offers[0], src: 'pop', volume: 0.5, note: 'offer 1'},
  {from: PH.offers[1], src: 'pop', volume: 0.4, note: 'offer 2'},
  {from: PH.offers[2], src: 'pop', volume: 0.32, note: 'offer 3'},
  {from: PH.zoom, src: 'zoom-air-fast', volume: 0.4, note: 'camera push to Yossi'},
  {from: PH.strip + 6, src: 'ui-message-pop', volume: 0.4, note: 'friends strip appears'},
  {from: PH.tap, src: 'switch-tap', volume: 0.75, note: 'tap choose'},
  {from: PH.toast, src: 'sparkle-touch', volume: 0.35, note: 'on the way toast'},
  {from: HOME.from, src: 'air-woosh-quick', volume: 0.45, note: 'cut to fixed home'},
  {from: HOME.badge, src: 'pop', volume: 0.4, note: 'fixed badge'},
  // end句式: riser -> impact -> sparkle
  {from: SHOTS.end.from - 15, src: 'riser-cine', volume: 0.45, trim: Math.round(4.86 * 30) - 30, dur: 30, note: 'riser into logo'},
  {from: SHOTS.logoLand, src: 'impact-cine-big', volume: 0.6, dur: 40, note: 'logo lands'},
  {from: SHOTS.logoLand + 6, src: 'sparkle', volume: 0.7, dur: 34, note: 'sparkle tail'},
];

export const KesherReel: React.FC<{bgm: boolean}> = ({bgm}) => {
  useFont();
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {f < SHOTS.hook.dur && <Hook />}
      {f >= SHOTS.phone.from && f < SHOTS.home.from && <PhoneScene />}
      {f >= SHOTS.home.from && f < SHOTS.end.from + 8 && <HomeScene />}
      {f >= SHOTS.end.from && <EndCard />}

      {bgm && (
        <Audio
          src={staticFile('sfx/house-vibez.mp3')}
          trimBefore={Math.round(16.3 * 30)}
          volume={(fr) =>
            interpolate(fr, [0, 6, beatF(5) - 6, beatF(5), DURATION - 14, DURATION], [0, 0.12, 0.12, 0.3, 0.3, 0.12], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      )}
      {SFX.map((s, i) => (
        <Sequence key={i} from={s.from} durationInFrames={s.dur ?? 60} layout="none">
          <Audio src={staticFile(`sfx/${s.src}.mp3`)} volume={s.volume} trimBefore={s.trim} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
