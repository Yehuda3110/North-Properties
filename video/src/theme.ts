import {Easing} from 'remotion';

// Brand: "קשר" (Kesher = connection). Trust blue + warm orange.
export const C = {
  navy: '#0B1A3C',
  night: '#070F24',
  blue: '#2F6BFF',
  blueDeep: '#1A47D1',
  orange: '#FF8A3D',
  bg: '#F3F6FC',
  card: '#FFFFFF',
  mute: '#6B7690',
  line: '#E3E8F2',
  green: '#17B26A',
  star: '#FFB020',
};

export const FONT = 'Heebo, sans-serif';
export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const DURATION = 450;

// BGM: house-vibez @ ~123 BPM, started on the 16.3s phrase downbeat.
export const BEAT = (60 / 123.05) * FPS; // ≈14.63 frames
export const beatF = (n: number) => Math.round(n * BEAT);

// Single source of truth for the timeline.
export const SHOTS = {
  hook: {from: 0, dur: beatF(5)}, // 0–73
  phone: {from: beatF(5), dur: beatF(22) - beatF(5)}, // 73–322
  post: {from: beatF(5)}, // 73
  offers: {from: beatF(10)}, // 146
  friends: {from: beatF(15)}, // 219
  tap: {from: beatF(21)}, // 307
  home: {from: beatF(22), dur: beatF(25) - beatF(22)}, // 322–366
  end: {from: beatF(25), dur: DURATION - beatF(25)}, // 366–450
  logoLand: beatF(26), // 380
};

// Motion personality: friendly/consumer ("亲和友好" → slightly bouncy landings).
export const EASE_IN = Easing.bezier(0.25, 0.46, 0.45, 0.94);
export const EASE_OUT_BACK = Easing.bezier(0.34, 1.56, 0.64, 1);
export const EASE_SMOOTH = Easing.bezier(0.4, 0, 0.2, 1);
