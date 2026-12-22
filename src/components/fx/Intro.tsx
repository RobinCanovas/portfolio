import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import {
  AnimatePresence,
  animate,
  backOut,
  circOut,
  easeInOut,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  type AnimationPlaybackControls,
  type MotionValue,
} from 'framer-motion';
import { useLang } from '../../i18n';
import {
  BUILD_MS,
  HANDOFF_MS,
  SKIP_MS,
  STILL_MS,
  STEPS,
  T,
  along,
  blendCamera,
  bow,
  cameraKeys,
  cameraPath,
  cameraTransform,
  curve,
  hiddenFiring,
  measure,
  restCamera,
  seg,
  stepAt,
  target,
  weight,
  type Layout,
  type Point,
} from './introTimeline';

export { BUILD_MS, HANDOFF_MS } from './introTimeline';

/** True while the home page may play its entrance animations (false while the intro covers it). */
export const IntroContext = createContext(true);
export const useRevealed = () => useContext(IntroContext);

/**
 * The intro plays each time the site is opened on the home page (not when navigating inside it, nor
 * when landing on a detail page). It can always be skipped; with reduced motion it is a still figure.
 */
export function shouldPlayIntro(): boolean {
  const hash = window.location.hash;
  if (hash && hash !== '#' && hash !== '#home') return false;
  // Opt-out flag, set by the tests and screenshot scripts only.
  try {
    return !window.sessionStorage.getItem('portfolio-no-intro');
  } catch {
    return true;
  }
}

/** Never wait longer than this for the title's web font. */
const FONT_WAIT_MS = 600;
const EASE = [0.16, 1, 0.3, 1] as const;
const INK = '#1b1915';
const INK_2 = '#48443c';
const INK_4 = '#a49d8e';
const ACCENT = '#b23c1c';
const BLUE = '#2c4f7c';
const CARD = '#fbfaf6';
const SUB = '₀₁₂₃₄₅₆₇₈₉';

const TITLE_SELECTOR = '[data-hero-name]';

type Stage = 'wait' | 'build' | 'skip' | 'handoff';

/* ------------------------------------------------------------------ */
/* Parts of the figure: each one reads the shared timeline              */
/* ------------------------------------------------------------------ */

/** A faint wire that draws itself from its start. */
function Wire({ progress, d, start, dur, stroke, opacity, width = 1 }: { progress: MotionValue<number>; d: string; start: number; dur: number; stroke: string; opacity: number; width?: number }) {
  const length = useTransform(progress, (p) => seg(p, start, dur, circOut));
  return <motion.path d={d} fill="none" stroke={stroke} strokeOpacity={opacity} strokeWidth={width} style={{ pathLength: length }} />;
}

/** The signal crossing one wire: a dot that leaves an ink trace behind it. */
function Pulse({ progress, a, b, wt, start, dur }: { progress: MotionValue<number>; a: Point; b: Point; wt: number; start: number; dur: number }) {
  const c = bow(a, b, wt);
  const s = useTransform(progress, (p) => seg(p, start, dur, easeInOut));
  const cx = useTransform(s, (v) => along(a, c, b, v).x);
  const cy = useTransform(s, (v) => along(a, c, b, v).y);
  const dot = useTransform(s, (v) => (v <= 0 || v >= 1 ? 0 : Math.min(1, v * 6, (1 - v) * 6)));
  return (
    <g>
      <motion.path d={curve(a, c, b)} fill="none" stroke={ACCENT} strokeOpacity={0.6} strokeWidth={1.4} style={{ pathLength: s }} />
      <motion.circle cx={cx} cy={cy} r={2.8} fill={ACCENT} style={{ opacity: dot }} />
    </g>
  );
}

/** A unit: the ring comes in with a small spring, the core inks in when the signal reaches it. */
function Unit({ progress, p, at, fire, r, core, fill = INK }: { progress: MotionValue<number>; p: Point; at: number; fire: number | null; r: number; core: number; fill?: string }) {
  const ring = useTransform(progress, (t) => r * backOut(seg(t, at, T.nodeDur)));
  const ink = useTransform(progress, (t) => (fire === null ? 0 : core * backOut(seg(t, fire, 300))));
  return (
    <g>
      <motion.circle cx={p.x} cy={p.y} r={ring} fill={CARD} stroke={INK} strokeWidth={1.2} />
      {fire !== null && <motion.circle cx={p.x} cy={p.y} r={ink} fill={fill} />}
    </g>
  );
}

/** One facet, set in the margin as the camera passes it, with its index as in a textbook figure. */
function Facet({ progress, i, p, text, mobile }: { progress: MotionValue<number>; i: number; p: Point; text: string; mobile: boolean }) {
  const shown = useTransform(progress, (t) => seg(t, T.facet(i) + 60, T.facetDur, circOut));
  const x = useTransform(shown, (v) => p.x - 16 - 14 * (1 - v));
  return (
    <g>
      <motion.text x={x} y={p.y} textAnchor="end" dominantBaseline="central" className="font-serif italic" fontSize={mobile ? 15 : 19} fill={INK_2} style={{ opacity: shown }}>
        {text}
      </motion.text>
      <motion.text x={p.x + 8} y={p.y - 10} className="font-mono" fontSize={9} fill={INK_4} style={{ opacity: shown }}>
        {`x${SUB[(i + 1) % 10]}`}
      </motion.text>
    </g>
  );
}

/** The output fires: one ring of ink spreads and fades, like a drop on paper. */
function Ripple({ progress, p }: { progress: MotionValue<number>; p: Point }) {
  const k = useTransform(progress, (t) => seg(t, T.outFire, 950, circOut));
  const r = useTransform(k, (v) => 8 + 30 * v);
  const opacity = useTransform(k, (v) => (v <= 0 || v >= 1 ? 0 : 0.5 * (1 - v)));
  return <motion.circle cx={p.x} cy={p.y} r={r} fill="none" stroke={ACCENT} strokeWidth={1.2} style={{ opacity }} />;
}

/** The name, written from left to right by a vermilion nib. */
function Name({ progress, L, text, nameRef, glide }: { progress: MotionValue<number>; L: Layout; text: string; nameRef: RefObject<HTMLSpanElement | null>; glide: Glide }) {
  const s = useTransform(progress, (t) => seg(t, T.name, T.nameDur, easeInOut));
  const clipPath = useTransform(s, (v) => `inset(-10% ${100 - 102 * v}% -20% 0)`);
  const nib = useTransform(s, (v) => `calc(${102 * v}% - 2px)`);
  const nibOpacity = useTransform(s, (v) => (v <= 0 || v >= 1 ? 0 : Math.min(1, v * 12, (1 - v) * 8)));
  return (
    <motion.span
      ref={nameRef}
      className="absolute inline-block font-serif whitespace-nowrap text-ink"
      style={{
        left: L.name.x,
        top: L.name.y,
        fontSize: L.name.font * L.name.scale,
        fontWeight: 380,
        lineHeight: 0.98,
        letterSpacing: '-0.035em',
        originX: 0,
        originY: 0,
        x: glide.x,
        y: glide.y,
        scale: glide.scale,
      }}
    >
      <motion.span className="inline-block" style={{ clipPath }}>
        {text}
      </motion.span>
      <motion.span className="absolute top-[0.1em] h-[0.82em] w-[1.5px] rounded-full bg-accent" style={{ left: nib, opacity: nibOpacity }} />
    </motion.span>
  );
}

interface Glide {
  x: MotionValue<number>;
  y: MotionValue<number>;
  scale: MotionValue<number>;
}

/**
 * The figure on its sheet, filmed by a camera. Everything is laid out once at its real size; the camera
 * is a single transform on the sheet, computed from the same timeline as the drawing, so it always looks
 * where the signal is.
 */
function Figure({
  L,
  facets,
  text,
  progress,
  settle,
  ink,
  nameRef,
  glide,
}: {
  L: Layout;
  facets: string[];
  text: string;
  progress: MotionValue<number>;
  settle: MotionValue<number>;
  ink: MotionValue<number>;
  nameRef: RefObject<HTMLSpanElement | null>;
  glide: Glide;
}) {
  const path = useMemo(() => cameraPath(cameraKeys(L)), [L]);
  const rest = useMemo(() => restCamera(L), [L]);
  const shot = (p: number, k: number) => cameraTransform(blendCamera(path(p), rest, k), rest);
  const x = useTransform([progress, settle], ([p, k]: number[]) => shot(p, k).x);
  const y = useTransform([progress, settle], ([p, k]: number[]) => shot(p, k).y);
  const scale = useTransform([progress, settle], ([p, k]: number[]) => shot(p, k).scale);

  const firing = useMemo(() => hiddenFiring(L.inputs.length, L.hidden.length), [L]);
  // Units that were reached pass the signal on, in the order they were reached.
  const relays = firing
    .map((at, j) => ({ j, at }))
    .filter((u): u is { j: number; at: number } => u.at !== null)
    .sort((a, b) => a.at - b.at);

  return (
    <motion.div aria-hidden="true" className="absolute top-0 left-0" style={{ width: L.w, height: L.h, x, y, scale, originX: 0, originY: 0 }}>
      <motion.svg className="absolute inset-0 overflow-visible" width={L.w} height={L.h} viewBox={`0 0 ${L.w} ${L.h}`} style={{ opacity: ink }}>
        {/* Wiring, input → hidden: every facet feeds every unit. Strong inhibitions in blue. */}
        {L.inputs.map((a, i) =>
          L.hidden.map((b, j) => {
            const wt = weight(i, j);
            const strong = Math.abs(wt) > 0.62;
            return (
              <Wire
                key={`a${i}-${j}`}
                progress={progress}
                d={curve(a, bow(a, b, wt), b)}
                start={T.wireIn(i, j)}
                dur={T.wireInDur}
                stroke={strong && wt < 0 ? BLUE : INK}
                opacity={strong ? 0.32 : 0.1 + Math.abs(wt) * 0.12}
                width={strong ? 1.2 : 1}
              />
            );
          }),
        )}
        {/* Wiring, hidden → output. */}
        {L.hidden.map((b, j) => (
          <Wire key={`b${j}`} progress={progress} d={curve(b, bow(b, L.out, weight(9, j)), L.out)} start={T.wireOut(j)} dur={T.wireOutDur} stroke={INK} opacity={0.26} width={1.2} />
        ))}
        {/* Output → the name. */}
        {!L.mobile && (
          <Wire
            progress={progress}
            d={`M${L.out.x + 9} ${L.out.y}L${L.name.x - 10} ${L.out.y}`}
            start={T.link}
            dur={T.linkDur}
            stroke={ACCENT}
            opacity={0.9}
            width={1.3}
          />
        )}

        {/* The signal: each facet fires towards the unit it weighs most on, the units reached pass it on. */}
        {L.inputs.map((a, i) => {
          const j = target(i, L.hidden.length);
          return <Pulse key={`p${i}`} progress={progress} a={a} b={L.hidden[j]} wt={weight(i, j)} start={T.fireIn(i)} dur={T.travelIn} />;
        })}
        {relays.map(({ j, at }, rank) => (
          <Pulse
            key={`q${j}`}
            progress={progress}
            a={L.hidden[j]}
            b={L.out}
            wt={weight(9, j)}
            start={Math.max(T.fireOut(rank), at + 80)}
            dur={T.travelOut}
          />
        ))}

        {/* Units and labels. */}
        {L.inputs.map((a, i) => (
          <g key={`n${i}`}>
            <Unit progress={progress} p={a} at={T.facet(i)} fire={T.fireIn(i)} r={4.5} core={2.4} />
            <Facet progress={progress} i={i} p={a} text={facets[i]} mobile={L.mobile} />
          </g>
        ))}
        {L.hidden.map((b, j) => (
          <Unit key={`h${j}`} progress={progress} p={b} at={T.hidden(j)} fire={firing[j]} r={5.5} core={3} />
        ))}
        <Ripple progress={progress} p={L.out} />
        <Unit progress={progress} p={L.out} at={T.out} fire={T.outFire} r={8} core={4.5} fill={ACCENT} />
        <OutputMark progress={progress} p={L.out} />
      </motion.svg>

      <Name progress={progress} L={L} text={text} nameRef={nameRef} glide={glide} />
    </motion.div>
  );
}

function OutputMark({ progress, p }: { progress: MotionValue<number>; p: Point }) {
  const shown = useTransform(progress, (t) => seg(t, T.out + 100, 400));
  return (
    <motion.text x={p.x} y={p.y - 17} textAnchor="middle" className="font-mono" fontSize={10} fill={INK_4} style={{ opacity: shown }}>
      ŷ
    </motion.text>
  );
}

/* ------------------------------------------------------------------ */
/* The intro                                                           */
/* ------------------------------------------------------------------ */

/**
 * Opening sequence, played when a visitor lands on the home page: "Fig. 1 — what I'm made of".
 * A small neural network draws itself on the paper while a camera films it. The camera travels down
 * the inputs as each facet is presented (maths, code, AI, strategy, scouting, volleyball, piano,
 * travel), follows the signal through the hidden layer, pushes in on the output as it fires and writes
 * my name, then pulls back on the whole figure. The figure fades and the name glides into the home title.
 *
 * One Motion value, `progress`, runs through the timeline; every stroke, dot and the camera are pure
 * functions of it. Skipping (button, click, scroll, Escape, Enter, Space) fast-forwards it while the
 * camera settles. With reduced motion the finished figure is shown still, then fades.
 */
export function Intro({ onReveal }: { onReveal: () => void }) {
  const { t } = useLang();
  const facets = t('intro.facets').split('|');
  const steps = t('intro.steps').split('|');
  const still = useReducedMotion() ?? false;
  const [open, setOpen] = useState(true);
  const [stage, setStage] = useState<Stage>('wait');
  const [layout, setLayout] = useState<Layout | null>(null);
  const [text, setText] = useState('');
  const [step, setStep] = useState(0);

  /** Milliseconds along the timeline. */
  const progress = useMotionValue(0);
  /** 0: the camera follows its shot list; 1: it rests on the whole figure. */
  const settle = useMotionValue(0);
  /** Opacity of the drawing (not of the name). */
  const ink = useMotionValue(1);
  const glide = { x: useMotionValue(0), y: useMotionValue(0), scale: useMotionValue(1) };
  const glideRef = useRef(glide);
  const bar = useTransform(progress, [0, BUILD_MS], [0, 1]);
  useMotionValueEvent(progress, 'change', (p) => setStep(stepAt(p)));

  const nameRef = useRef<HTMLSpanElement>(null);
  const skipRequest = useRef<() => void>(() => undefined);
  const revealRef = useRef(onReveal);
  useEffect(() => {
    revealRef.current = onReveal;
  }, [onReveal]);
  const skip = useCallback(() => skipRequest.current(), []);
  const count = facets.length;

  useEffect(() => {
    window.scrollTo(0, 0);
    const title = document.querySelector<HTMLElement>(TITLE_SELECTOR);
    // The real title waits, invisible, for the written name to land on it.
    title?.style.setProperty('opacity', '0');
    const html = document.documentElement;
    const overflow = html.style.overflow;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));
    const clearTimers = () => timers.splice(0).forEach((id) => window.clearTimeout(id));
    const running: AnimationPlaybackControls[] = [];
    const play = (a: AnimationPlaybackControls) => running.push(a);
    const stopAll = () => running.splice(0).forEach((a) => a.stop());
    const g = glideRef.current;

    let stageNow: Stage = 'wait';
    let drawn = false;
    let laid: Layout | null = null;
    let released = false;
    const release = () => {
      if (released) return;
      released = true;
      clearTimers();
      stopAll();
      title?.style.removeProperty('opacity');
      html.style.overflow = overflow;
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchmove', onWheel);
      window.removeEventListener('resize', onResize);
    };
    const finish = () => {
      release();
      setOpen(false);
    };

    const handoff = () => {
      if (released || stageNow === 'handoff') return;
      stageNow = 'handoff';
      clearTimers();
      stopAll();
      setStage('handoff');
      revealRef.current();
      if (!drawn) {
        later(finish, 380);
        return;
      }
      // The figure is complete and the camera at rest, whatever happened before.
      progress.set(BUILD_MS);
      settle.set(1);
      play(animate(ink, 0, { duration: 0.38, ease: EASE }));
      if (still) {
        // No travel: the page shows through as the sheet fades.
        title?.style.removeProperty('opacity');
        later(finish, 620);
        return;
      }
      // FLIP: the written name travels onto the real title, which then takes over in place. With the
      // camera at rest the sheet is not transformed, so the name stands at its laid-out place: no need
      // to wait for a frame (a background tab may not paint one) to know where it starts.
      const to = title?.getBoundingClientRect();
      const width = nameRef.current?.offsetWidth || laid?.name.w || 0;
      if (laid && to && width) {
        const o = { duration: HANDOFF_MS / 1000, ease: EASE };
        play(animate(g.x, to.left - laid.name.x, o));
        play(animate(g.y, to.top - laid.name.y, o));
        play(animate(g.scale, to.width / width, o));
        later(finish, HANDOFF_MS + 60);
      } else {
        later(finish, 380);
      }
    };

    /** `insist`: a second deliberate request (key, click) goes straight to the page; a scroll gesture does not. */
    const fastForward = (insist = true) => {
      if (released) return;
      if (stageNow === 'skip') return insist ? handoff() : undefined;
      if (stageNow === 'wait' || !drawn || still) return handoff();
      if (stageNow !== 'build') return;
      stageNow = 'skip';
      setStage('skip');
      clearTimers();
      stopAll();
      // The rest of the drawing plays quickly while the camera settles on the whole figure.
      play(animate(progress, BUILD_MS, { duration: SKIP_MS / 1000, ease: easeInOut }));
      play(animate(settle, 1, { duration: SKIP_MS / 1000, ease: EASE }));
      later(handoff, SKIP_MS);
    };
    skipRequest.current = fastForward;

    const start = () => {
      // Released already (React dev mode mounts effects twice): the font promise must not restart it.
      if (released || stageNow !== 'wait') return;
      const r = title?.getBoundingClientRect();
      const l = title && r ? measure({ width: r.width, height: r.height, font: parseFloat(getComputedStyle(title).fontSize) || 96 }, window.innerWidth, window.innerHeight, count) : null;
      stageNow = 'build';
      setStage('build');
      // Nothing to draw (no title on screen): open the page straight away.
      if (!l) {
        later(handoff, 200);
        return;
      }
      drawn = true;
      laid = l;
      setText(title?.textContent ?? '');
      setLayout(l);
      if (still) {
        progress.set(BUILD_MS);
        settle.set(1);
        ink.set(0);
        play(animate(ink, 1, { duration: 0.5 }));
        later(handoff, STILL_MS);
        return;
      }
      progress.set(0);
      settle.set(0);
      ink.set(1);
      play(animate(progress, BUILD_MS, { duration: BUILD_MS / 1000, ease: 'linear' }));
      later(handoff, BUILD_MS);
    };
    const fonts = document.fonts;
    if (title && fonts?.ready) {
      later(start, FONT_WAIT_MS);
      fonts.ready.then(start, start);
    } else {
      start();
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        skipRequest.current();
      }
    };
    const onWheel = () => fastForward(false);
    const onResize = () => fastForward(false);
    html.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchmove', onWheel, { passive: true });
    window.addEventListener('resize', onResize);
    return release;
  }, [count, still, progress, settle, ink]);

  if (!open) return null;
  const gone = stage === 'handoff';
  const L = layout;

  return (
    <div role="presentation" data-testid="intro" onClick={skip} className="fixed inset-0 z-[65] cursor-pointer overflow-hidden" style={{ pointerEvents: gone ? 'none' : undefined }}>
      {/* The intro sits on the same paper as the page: when it fades, nothing changes but the figure. */}
      <motion.div aria-hidden="true" className="absolute inset-0 bg-paper" initial={false} animate={{ opacity: gone ? 0 : 1 }} transition={{ duration: 0.56, delay: still ? 0 : 0.12, ease: EASE }} />

      {L && (
        <motion.div className="absolute inset-0" initial={false} animate={{ opacity: gone && still ? 0 : 1 }} transition={{ duration: 0.56, ease: EASE }}>
          <Figure L={L} facets={facets} text={text} progress={progress} settle={settle} ink={ink} nameRef={nameRef} glide={glide} />
        </motion.div>
      )}

      {/* The caption stays put while the camera moves, like the legend under a figure in a report. */}
      {L && (
        <motion.div
          aria-hidden="true"
          className="absolute top-6 left-5 rounded-sm bg-paper shadow-[0_0_16px_12px_var(--color-paper)] sm:top-auto sm:bottom-8 sm:left-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: gone ? 0 : 1 }}
          transition={{ duration: gone ? 0.3 : 0.7, ease: EASE }}
        >
          <p className="flex items-baseline gap-3 whitespace-nowrap">
            <span className="label text-ink-3">{t('intro.fig')}</span>
            <span className="font-serif text-xl text-ink-2 italic sm:text-2xl">{t('intro.caption')}</span>
          </p>
          {!still && (
            <p className="relative mt-1.5 h-5 overflow-hidden label text-ink-3">
              <AnimatePresence initial={false}>
                <motion.span
                  key={step}
                  className="absolute inset-x-0 top-0 flex items-baseline gap-2 whitespace-nowrap"
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={{ y: '-100%', opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  <span className="font-mono text-[11px] text-ink-4">
                    {step + 1}/{STEPS.length}
                  </span>
                  {steps[step]}
                </motion.span>
              </AnimatePresence>
            </p>
          )}
        </motion.div>
      )}

      {/* Skip: in plain sight from the first frame, with the time left drawn underneath. */}
      <motion.button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          skip();
        }}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: gone ? 0 : 1, y: 0 }}
        transition={{ duration: gone ? 0.25 : 0.5, delay: gone ? 0 : 0.2, ease: EASE }}
        className="btn-line lift absolute right-4 bottom-[max(1.25rem,env(safe-area-inset-bottom))] inline-flex items-center gap-3 overflow-hidden rounded-full bg-card px-5 py-2.5 text-sm font-medium sm:right-8 sm:bottom-8"
      >
        {t('intro.skip')}
        <kbd aria-hidden="true" className="hidden rounded border border-rule bg-paper px-1.5 py-px font-mono text-[11px] font-normal text-ink-3 sm:inline">
          {t('intro.key')}
        </kbd>
        <motion.span aria-hidden="true" className="absolute inset-x-5 bottom-1 h-px origin-left bg-accent/70" style={{ scaleX: bar }} />
      </motion.button>
    </div>
  );
}
