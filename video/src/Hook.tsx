import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {C, FONT, SHOTS} from './theme';
import {Caption, clamp} from './ui';

// Drip hits (global frames) — shared with the SFX table.
export const DRIPS = [8, 30, 52];
const FALL = 14; // frames from leaving the pipe to hitting the puddle
const PIPE_Y = 620;
const FLOOR_Y = 1420;
const X = 540;

const Drop: React.FC<{hit: number}> = ({hit}) => {
  const f = useCurrentFrame();
  const start = hit - FALL;
  // forming at the joint, then free fall (accelerating)
  const form = interpolate(f, [start - 10, start], [0.2, 1], clamp);
  const t = interpolate(f, [start, hit], [0, 1], clamp);
  const y = PIPE_Y + 40 + (FLOOR_Y - PIPE_Y - 40) * t * t;
  const visible = f < hit;
  const ripple = interpolate(f, [hit, hit + 22], [0, 1], clamp);
  return (
    <>
      {visible && (
        <div
          style={{
            position: 'absolute',
            left: X - 16 * form,
            top: y - 22 * form,
            width: 32 * form,
            height: 44 * form,
            borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
            background: 'linear-gradient(160deg,#BFE3FF,#3E8BFF)',
            boxShadow: '0 0 24px rgba(90,160,255,0.6)',
          }}
        />
      )}
      {f >= hit && ripple < 1 && (
        <div
          style={{
            position: 'absolute',
            left: X - 40 - 220 * ripple,
            top: FLOOR_Y - 10 - 26 * ripple,
            width: 80 + 440 * ripple,
            height: 20 + 52 * ripple,
            borderRadius: '50%',
            border: `4px solid rgba(120,180,255,${0.8 * (1 - ripple)})`,
          }}
        />
      )}
    </>
  );
};

export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, SHOTS.hook.dur], [1, 1.07], clamp);
  return (
    <AbsoluteFill style={{background: `radial-gradient(120% 80% at 50% 45%, #13234B 0%, ${C.night} 70%)`}}>
      <AbsoluteFill style={{transform: `scale(${push})`}}>
        {/* pipe */}
        <div style={{position: 'absolute', left: -40, top: PIPE_Y - 50, width: 1160, height: 70, background: 'linear-gradient(#9AA6BD,#5C6782)', borderRadius: 12}} />
        <div style={{position: 'absolute', left: X - 70, top: PIPE_Y - 70, width: 140, height: 110, background: 'linear-gradient(#B5C0D4,#6B7690)', borderRadius: 16}} />
        <div style={{position: 'absolute', left: X - 30, top: PIPE_Y + 30, width: 60, height: 22, background: '#5C6782', borderRadius: '0 0 12px 12px'}} />
        {/* puddle */}
        <div
          style={{
            position: 'absolute',
            left: X - 300,
            top: FLOOR_Y - 30,
            width: 600,
            height: 70,
            borderRadius: '50%',
            background: 'radial-gradient(closest-side, rgba(80,150,255,0.45), rgba(80,150,255,0))',
          }}
        />
        {DRIPS.map((h) => (
          <Drop key={h} hit={h} />
        ))}
      </AbsoluteFill>
      {/* clock chip */}
      <div
        style={{
          position: 'absolute',
          top: 1560,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          opacity: interpolate(f, [4, 12], [0, 1], clamp),
        }}
      >
        <div
          style={{
            direction: 'ltr',
            fontFamily: FONT,
            fontWeight: 700,
            fontSize: 54,
            color: '#fff',
            background: 'rgba(255,255,255,0.1)',
            border: '2px solid rgba(255,255,255,0.18)',
            padding: '14px 38px',
            borderRadius: 60,
            display: 'flex',
            gap: 18,
            alignItems: 'center',
          }}
        >
          <div style={{width: 40, height: 40, borderRadius: '50%', boxShadow: '-10px 6px 0 0 #FFD166', transform: 'translate(8px,-4px)'}} />
          <span style={{fontVariantNumeric: 'tabular-nums'}}>23:4{f < 40 ? 7 : 8}</span>
        </div>
      </div>
      <Caption
        y={250}
        size={124}
        color="#fff"
        words={[
          {t: 'נזילה', color: C.orange, at: 0},
          {t: 'באמצע', at: 5},
          {t: 'הלילה?', at: 10},
        ]}
      />
    </AbsoluteFill>
  );
};
