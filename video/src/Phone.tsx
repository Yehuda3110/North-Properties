import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {C, FONT, SHOTS, beatF} from './theme';
import {Avatar, Caption, LogoMark, clamp, popIn, smooth} from './ui';

// ---- key frames (global), shared with the SFX table ----
export const PH = {
  enter: SHOTS.post.from, // 73
  chip: SHOTS.post.from + 18, // 91
  typeA: SHOTS.post.from + 22, // 95
  typeB: SHOTS.post.from + 52, // 125
  press: beatF(9), // 132
  toOffers: SHOTS.offers.from, // 146
  offers: [beatF(11), beatF(12), beatF(13)], // 161,176,190
  zoom: SHOTS.friends.from, // 249
  strip: SHOTS.friends.from + 12, // 261
  tap: SHOTS.tap.from, // 336
  toast: SHOTS.tap.from + 5,
};

const JOB = 'נזילה מתחת לכיור במטבח';
const SW = 600; // screen width
const SH = 1260; // screen height

const StatusBar: React.FC<{dark?: boolean}> = () => (
  <div
    style={{
      height: 70,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 46px',
      fontFamily: FONT,
      fontWeight: 600,
      fontSize: 24,
      color: C.navy,
      direction: 'ltr',
    }}
  >
    <span>23:48</span>
    <div style={{width: 150, height: 34, background: '#000', borderRadius: 20}} />
    <span style={{letterSpacing: 2}}>●●●</span>
  </div>
);

const AppHeader: React.FC = () => (
  <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '10px 36px 0', direction: 'rtl'}}>
    <LogoMark size={52} />
    <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 38, color: C.navy}}>קשר</span>
  </div>
);

// ---------------- Screen A: post a job ----------------
const PostScreen: React.FC = () => {
  const f = useCurrentFrame();
  const chips = ['אינסטלציה', 'חשמל', 'מיזוג', 'ניקיון'];
  const sel = f >= PH.chip;
  const n = Math.round(interpolate(f, [PH.typeA, PH.typeB], [0, JOB.length], clamp));
  const caret = f >= PH.typeA && Math.floor(f / 8) % 2 === 0;
  const press = interpolate(f, [PH.press - 3, PH.press, PH.press + 6], [1, 0.93, 1], clamp);
  return (
    <div style={{direction: 'rtl', padding: '30px 36px', fontFamily: FONT}}>
      <div style={{fontSize: 46, fontWeight: 800, color: C.navy}}>מה צריך לתקן?</div>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 28}}>
        {chips.map((c, i) => {
          const on = i === 0 && sel;
          const s = i === 0 ? interpolate(f, [PH.chip, PH.chip + 4, PH.chip + 10], [1, 0.9, 1], clamp) : 1;
          return (
            <div
              key={c}
              style={{
                padding: '14px 26px',
                borderRadius: 40,
                fontSize: 28,
                fontWeight: 600,
                background: on ? C.blue : '#fff',
                color: on ? '#fff' : C.navy,
                border: `2px solid ${on ? C.blue : C.line}`,
                transform: `scale(${s})`,
              }}
            >
              {c}
            </div>
          );
        })}
      </div>
      <div style={{fontSize: 28, fontWeight: 600, color: C.mute, marginTop: 40}}>תארו את הבעיה</div>
      <div
        style={{
          marginTop: 14,
          height: 190,
          borderRadius: 26,
          background: '#fff',
          border: `2px solid ${f >= PH.typeA ? C.blue : C.line}`,
          padding: '24px 26px',
          fontSize: 34,
          fontWeight: 500,
          color: C.navy,
          boxSizing: 'border-box',
        }}
      >
        {JOB.slice(0, n)}
        {caret && <span style={{color: C.blue, fontWeight: 300}}>|</span>}
      </div>
      <div style={{display: 'flex', gap: 14, marginTop: 26}}>
        {['תל אביב', 'דחוף · עכשיו'].map((t) => (
          <div key={t} style={{flex: 1, padding: '20px 22px', borderRadius: 22, background: '#fff', border: `2px solid ${C.line}`, fontSize: 27, fontWeight: 600, color: C.navy}}>
            {t}
          </div>
        ))}
      </div>
      <div
        style={{
          marginTop: 160,
          height: 104,
          borderRadius: 30,
          background: `linear-gradient(90deg, ${C.blueDeep}, ${C.blue})`,
          color: '#fff',
          fontSize: 38,
          fontWeight: 800,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${press})`,
          boxShadow: '0 16px 30px rgba(47,107,255,0.35)',
        }}
      >
        פרסם עבודה
      </div>
    </div>
  );
};

// ---------------- Screen B: offers ----------------
const OFFERS = [
  {name: 'יוסי כהן', letter: 'י', bg: '#2F6BFF', rating: '4.9', jobs: 214, price: 280, eta: 12},
  {name: 'דני לוי', letter: 'ד', bg: '#8B5CF6', rating: '4.7', jobs: 96, price: 250, eta: 25},
  {name: 'אבי מזרחי', letter: 'א', bg: '#0EA5A4', rating: '4.8', jobs: 158, price: 310, eta: 18},
];
const FRIENDS = [
  {l: 'מ', bg: '#F97316'},
  {l: 'ש', bg: '#EC4899'},
  {l: 'ר', bg: '#22C55E'},
];

const OfferCard: React.FC<{i: number}> = ({i}) => {
  const f = useCurrentFrame();
  const o = OFFERS[i];
  const {p, o: op} = popIn(f, PH.offers[i], 14);
  const dim = i === 0 ? 1 : interpolate(f, [PH.zoom, PH.zoom + 12], [1, 0.35], clamp);
  const strip = i === 0 ? smooth(f, PH.strip, PH.strip + 14) : 0;
  const chosen = i === 0 && f >= PH.tap + 2;
  const btnS = i === 0 ? interpolate(f, [PH.tap - 2, PH.tap + 1, PH.tap + 8], [1, 0.88, 1], clamp) : 1;
  const ripple = i === 0 ? interpolate(f, [PH.tap, PH.tap + 14], [0, 1], clamp) : 0;
  return (
    <div
      style={{
        opacity: op * dim,
        transform: `translateX(${(1 - p) * -120}px) scale(${0.9 + 0.1 * p})`,
        background: '#fff',
        borderRadius: 30,
        border: `2px solid ${i === 0 && f >= PH.zoom ? C.blue : C.line}`,
        boxShadow: '0 12px 28px rgba(11,26,60,0.08)',
        padding: '24px 24px',
        marginBottom: 22,
        overflow: 'hidden',
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
        <Avatar letter={o.letter} bg={o.bg} size={92} />
        <div style={{flex: 1}}>
          <div style={{fontSize: 34, fontWeight: 800, color: C.navy}}>{o.name}</div>
          <div style={{fontSize: 25, fontWeight: 600, color: C.mute, marginTop: 4}}>
            <span style={{color: C.star}}>★</span> {o.rating} · {o.jobs} עבודות
          </div>
        </div>
        <div style={{textAlign: 'left'}}>
          <div style={{fontSize: 38, fontWeight: 800, color: C.navy}}>{o.price} ₪</div>
          <div style={{fontSize: 24, fontWeight: 600, color: C.mute}}>{o.eta} דק׳</div>
        </div>
      </div>
      {i === 0 && (
        <div style={{height: 150 * strip, overflow: 'hidden', opacity: strip}}>
          <div style={{marginTop: 20, padding: '18px 20px', borderRadius: 22, background: '#EEF3FF', display: 'flex', alignItems: 'center', gap: 16}}>
            <div style={{display: 'flex'}}>
              {FRIENDS.map((fr, k) => {
                const a = popIn(f, PH.strip + 6 + k * 4, 12);
                return (
                  <div key={k} style={{marginRight: k === 0 ? 0 : -18, opacity: a.o, transform: `scale(${a.p})`}}>
                    <Avatar letter={fr.l} bg={fr.bg} size={62} ring="#EEF3FF" />
                  </div>
                );
              })}
            </div>
            <div>
              <div style={{fontSize: 27, fontWeight: 800, color: C.blueDeep}}>3 חברים שלך עבדו איתו</div>
              <div style={{fontSize: 22, fontWeight: 500, color: C.mute, marginTop: 2}}>״הגיע תוך 10 דק׳!״ — מיכל</div>
            </div>
          </div>
        </div>
      )}
      <div style={{position: 'relative', marginTop: 18, height: 72}}>
        <div
          style={{
            height: 72,
            borderRadius: 22,
            background: chosen ? C.green : i === 0 ? C.blue : '#EEF3FF',
            color: chosen || i === 0 ? '#fff' : C.blue,
            fontSize: 30,
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${btnS})`,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {chosen ? '✓ נבחר' : 'בחר'}
          {ripple > 0 && ripple < 1 && (
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: 700 * ripple,
                height: 700 * ripple,
                marginLeft: -350 * ripple,
                marginTop: -350 * ripple,
                borderRadius: '50%',
                background: `rgba(255,255,255,${0.45 * (1 - ripple)})`,
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};

const OffersScreen: React.FC = () => {
  const f = useCurrentFrame();
  const count = f >= PH.offers[2] ? 3 : f >= PH.offers[1] ? 2 : f >= PH.offers[0] ? 1 : 0;
  const pulse = 0.5 + 0.5 * Math.sin(f / 4);
  return (
    <div style={{direction: 'rtl', padding: '26px 30px', fontFamily: FONT}}>
      <div style={{fontSize: 26, fontWeight: 600, color: C.mute}}>נזילה מתחת לכיור · תל אביב</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 6, marginBottom: 26}}>
        <div style={{fontSize: 44, fontWeight: 800, color: C.navy}}>{count === 0 ? 'מחפשים בעלי מקצוע…' : `${count} הצעות התקבלו`}</div>
        <div style={{width: 16, height: 16, borderRadius: 8, background: C.green, opacity: 0.4 + 0.6 * pulse}} />
      </div>
      {[0, 1, 2].map((i) => (
        <OfferCard key={i} i={i} />
      ))}
    </div>
  );
};

const Toast: React.FC = () => {
  const f = useCurrentFrame();
  const {p, o} = popIn(f, PH.toast, 12);
  return (
    <div
      style={{
        position: 'absolute',
        left: 30,
        right: 30,
        top: 84,
        opacity: o,
        transform: `translateY(${(1 - p) * -160}px)`,
        background: C.navy,
        color: '#fff',
        borderRadius: 28,
        padding: '26px 30px',
        direction: 'rtl',
        fontFamily: FONT,
        display: 'flex',
        alignItems: 'center',
        gap: 18,
        boxShadow: '0 20px 40px rgba(11,26,60,0.35)',
      }}
    >
      <div style={{width: 54, height: 54, borderRadius: 27, background: C.green, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, fontWeight: 800}}>✓</div>
      <div>
        <div style={{fontSize: 32, fontWeight: 800}}>יוסי בדרך אליך</div>
        <div style={{fontSize: 24, fontWeight: 500, opacity: 0.75}}>מגיע בעוד 12 דקות</div>
      </div>
    </div>
  );
};

export const PhoneScene: React.FC = () => {
  const f = useCurrentFrame();
  // phone enters from below with a friendly overshoot
  const enter = popIn(f, PH.enter, 20).p;
  // camera push into the chosen card for the social-proof beat
  const zoom = smooth(f, PH.zoom, PH.zoom + 22);
  const scale = 1 + 0.3 * zoom;
  const ty = (1 - enter) * 1300;
  // screen A -> B slide (RTL: next screen arrives from the left)
  const sw = smooth(f, PH.toOffers - 2, PH.toOffers + 10);
  const blobs = f / 30;

  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, #EAF0FF 0%, ${C.bg} 55%, #FFF3EA 100%)`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', width: 700, height: 700, borderRadius: '50%', left: -260 + 30 * Math.sin(blobs), top: 820, background: 'radial-gradient(closest-side, rgba(47,107,255,0.18), rgba(47,107,255,0))'}} />
      <div style={{position: 'absolute', width: 640, height: 640, borderRadius: '50%', right: -240, top: 1250 + 30 * Math.cos(blobs), background: 'radial-gradient(closest-side, rgba(255,138,61,0.18), rgba(255,138,61,0))'}} />

      {/* captions */}
      {f < PH.toOffers && (
        <Caption color={C.navy} words={[{t: 'מפרסמים', at: PH.enter + 4}, {t: 'את', at: PH.enter + 9}, {t: 'העבודה', color: C.blue, at: PH.enter + 13}]} />
      )}
      {f >= PH.toOffers && f < PH.zoom && (
        <Caption color={C.navy} words={[{t: 'בעלי', at: PH.toOffers}, {t: 'מקצוע', at: PH.toOffers + 4}, {t: 'מציעים', color: C.blue, at: PH.toOffers + 10}, {t: 'את', at: PH.toOffers + 14}, {t: 'עצמם', at: PH.toOffers + 17}]} />
      )}
      {f >= PH.zoom && f < PH.tap && (
        <Caption color={C.navy} words={[{t: 'רואים', at: PH.zoom}, {t: 'מי', at: PH.zoom + 4}, {t: 'מהחברים', color: C.orange, at: PH.zoom + 8}, {t: 'כבר', at: PH.zoom + 14}, {t: 'עבד', at: PH.zoom + 17}, {t: 'איתם', at: PH.zoom + 20}]} />
      )}
      {f >= PH.tap && <Caption color={C.navy} words={[{t: 'בוחרים.', color: C.blue, at: PH.tap}]} />}

      {/* phone */}
      <div
        style={{
          position: 'absolute',
          left: (1080 - 640) / 2,
          top: 600,
          width: 640,
          height: 1300,
          borderRadius: 90,
          background: '#0E1424',
          padding: 20,
          boxSizing: 'border-box',
          transformOrigin: '50% 25%',
          transform: `translateY(${ty}px) scale(${scale})`,
          boxShadow: '0 60px 120px rgba(11,26,60,0.30), 0 0 0 3px #2A3350 inset',
        }}
      >
        <div style={{width: SW, height: SH, borderRadius: 72, overflow: 'hidden', background: C.bg, position: 'relative'}}>
          <StatusBar />
          <AppHeader />
          <div style={{position: 'absolute', top: 150, left: 0, width: SW, transform: `translateX(${sw * SW}px)`}}>
            <PostScreen />
          </div>
          <div style={{position: 'absolute', top: 150, left: 0, width: SW, transform: `translateX(${(sw - 1) * SW}px)`}}>
            <OffersScreen />
          </div>
          {f >= PH.toast && <Toast />}
        </div>
      </div>
    </AbsoluteFill>
  );
};
