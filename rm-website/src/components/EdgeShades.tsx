// src/components/EdgeShades.tsx
//
// Black shading along the top and bottom of the window, behind everything,
// to give the background some depth.
//
// - Curved: Portfolio on desktop. The shading follows the carousel's outline
//   (ringEdge: its top and bottom edges as the camera sees them, lean and
//   curve included), fading out just short of the cards. It stays put as the
//   page scrolls.
// - Straight: every other page, and Portfolio on phones (which has no
//   carousel): plain bands.
//
// Rendered once, outside the pages. Going between Portfolio and another page
// the one turns into the other, in step with the page transition: the
// shading's edge moves from the carousel's leaning curve to a level line (or
// back), so the shading looks like it straightens and turns as one piece.
// Between two other pages nothing changes.
//
// It is one shape whose edge moves, drawn on a canvas, rather than the two
// shapes crossfaded: crossfading showed both edges at once, at different
// heights, as faint lines sliding past during the transition.
//
// The navbar's strip is covered by a copy of the background (.nav-cover), so
// the shading is copied into that too (.shade-strip): it carries on under
// the navbar without a seam.

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { carouselBoxHeight, ringEdge } from "./carouselGeometry";
import { useIsPhone } from "../hooks/useMediaQuery";
import type { Direction } from "./PageTransition";

/** How dark the shading gets at its darkest, along the window's edge. */
const SHADE_ALPHA = 0.9;
/**
 * The fade, from full shading to none: [share of the way, share of full].
 * A cosine, so it eases out of the solid part and into nothing with no
 * visible knee at either end.
 */
const PROFILE: [number, number][] = Array.from({ length: 17 }, (_, i) => [
  i / 16,
  (1 + Math.cos((Math.PI * i) / 16)) / 2,
]);
/**
 * The curved shading is drawn for the carousel at this zoom: between its
 * size at the top of Portfolio (1) and scrolled down to it (1.2). It stays
 * at that size whatever the scroll.
 */
const CURVED_ZOOM = 1.1;
/** The straight bands' depth, as a share of the window's height. */
const BAND = 0.24;
const PHONE_BAND = 0.16;
/** Curved <-> straight: as long as the page transition, on a sine ease. */
const MORPH_MS = 700;
const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;
/** First load: the curved shading comes in from the edges with the carousel. */
const INTRO_DELAY_MS = 100;
const INTRO_MS = 1500;
const easeOutQuint = (t: number) => 1 - Math.pow(1 - t, 5);
/** Width of the columns the shading is drawn in (CSS px). */
const COLUMN = 4;

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * The fade (full at the top, none at the bottom), 256px long, stretched to
 * draw each column. It is drawn from the middle of a 3px-wide strip with
 * solid rows above it and clear rows below, so the smoothing at its edges
 * blends with what is really there: drawn alone, its edges blended with
 * nothing, which left a faint light seam along the shading.
 */
const FADE_SRC = { x: 1, y: 2, w: 1, h: 256 };
function makeFadeStrip(): HTMLCanvasElement {
  const strip = document.createElement("canvas");
  strip.width = 3;
  strip.height = FADE_SRC.h + 4;
  const ctx = strip.getContext("2d");
  if (ctx) {
    ctx.fillStyle = `rgba(0, 0, 0, ${SHADE_ALPHA})`;
    ctx.fillRect(0, 0, 3, FADE_SRC.y);
    const g = ctx.createLinearGradient(0, FADE_SRC.y, 0, FADE_SRC.y + FADE_SRC.h);
    for (const [at, share] of PROFILE) g.addColorStop(at, `rgba(0, 0, 0, ${SHADE_ALPHA * share})`);
    ctx.fillStyle = g;
    ctx.fillRect(0, FADE_SRC.y, 3, FADE_SRC.h);
  }
  return strip;
}

type Geometry = {
  width: number;
  height: number;
  /** Per column: where the curved shading ends, at the top and at the bottom. */
  curvedTop: Float32Array;
  curvedBottom: Float32Array;
  /** Fade lengths: curved, and straight. */
  curvedFade: number;
  straightFade: number;
};

/**
 * Where the curved shading ends in each column, in window pixels: the
 * carousel's outline (its box laid out as in HomePage: centred, moved down by
 * --carousel-shift, at CURVED_ZOOM), less a small gap.
 */
function measureGeometry(width: number, height: number, shift: number, phone: boolean): Geometry {
  const columns = Math.ceil(width / COLUMN);
  const curvedTop = new Float32Array(columns);
  const curvedBottom = new Float32Array(columns);
  const boxHeight = carouselBoxHeight(width);
  const centreY = height / 2 + shift;
  const gap = width * 0.012 * CURVED_ZOOM;
  const top = ringEdge(width, 1);
  const bottom = ringEdge(width, -1);
  const at = (edge: [number, number][], x: number) => {
    let i = 1;
    while (i < edge.length - 1 && edge[i][0] < x) i++;
    const [x0, y0] = edge[i - 1];
    const [x1, y1] = edge[i];
    return x1 === x0 ? y0 : y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
  };
  for (let c = 0; c < columns; c++) {
    // This column's centre, in the carousel's own (unzoomed) box.
    const x = width / 2 + ((c + 0.5) * COLUMN - width / 2) / CURVED_ZOOM;
    curvedTop[c] = centreY + (at(top, x) - boxHeight / 2) * CURVED_ZOOM - gap;
    curvedBottom[c] = centreY + (at(bottom, x) - boxHeight / 2) * CURVED_ZOOM + gap;
  }
  return {
    width,
    height,
    curvedTop,
    curvedBottom,
    curvedFade: Math.min(220, Math.max(110, height * 0.2)) * CURVED_ZOOM,
    straightFade: height * (phone ? PHONE_BAND : BAND),
  };
}

/**
 * Draws the shading. `straight`: 0 curved, 1 straight, or partway between.
 * `arrived`: the first-load slide in from the edges, 0 off to 1 in place.
 */
function drawShading(
  canvas: HTMLCanvasElement,
  geo: Geometry,
  fadeStrip: HTMLCanvasElement,
  straight: number,
  arrived: number
) {
  const { width, height } = geo;
  if (canvas.width !== Math.ceil(width)) canvas.width = Math.ceil(width);
  if (canvas.height !== Math.ceil(height)) canvas.height = Math.ceil(height);
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.imageSmoothingEnabled = true;
  ctx.fillStyle = `rgba(0, 0, 0, ${SHADE_ALPHA})`;

  const fade = lerp(geo.curvedFade, geo.straightFade, straight);
  for (let c = 0; c < geo.curvedTop.length; c++) {
    const x = c * COLUMN;
    // Where the shading ends here: the curve, the level line, or between.
    let top = lerp(geo.curvedTop[c], geo.straightFade, straight);
    let bottom = lerp(geo.curvedBottom[c], height - geo.straightFade, straight);
    // Sliding in on first load: further out, by up to its whole depth.
    top -= (1 - arrived) * (top + 1);
    bottom += (1 - arrived) * (height - bottom + 1);

    const { x: sx, y: sy, w: sw, h: sh } = FADE_SRC;
    // Top: solid down to a fade's length above the end, then fading out.
    // The two meet on a whole pixel, so they join without a seam.
    const topSolid = Math.round(top - fade);
    if (topSolid > 0) ctx.fillRect(x, 0, COLUMN, topSolid);
    ctx.drawImage(fadeStrip, sx, sy, sw, sh, x, topSolid, COLUMN, fade);

    // Bottom: the same, upside down.
    const bottomSolid = Math.round(bottom + fade);
    if (bottomSolid < height) ctx.fillRect(x, bottomSolid, COLUMN, height - bottomSolid);
    ctx.save();
    ctx.translate(0, bottomSolid);
    ctx.scale(1, -1);
    ctx.drawImage(fadeStrip, sx, sy, sw, sh, x, 0, COLUMN, fade);
    ctx.restore();
  }
}

function useWindowSize() {
  const [size, setSize] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }));
  useEffect(() => {
    let frame = 0;
    const onResize = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        setSize((s) => (s.w === w && s.h === h ? s : { w, h }));
      });
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
    };
  }, []);
  return size;
}

/** The navbar strip's cover (App's .nav-cover), once it is on the page. */
function useNavCover() {
  const [el, setEl] = useState<Element | null>(null);
  useLayoutEffect(() => setEl(document.querySelector(".nav-cover")), []);
  return el;
}

type Tween = { from: number; to: number; start: number; ms: number; ease: (t: number) => number };

type Props = {
  /** Normalized path of the page being shown. */
  path: string;
  direction: Direction;
  reduced: boolean;
};

const EdgeShades: React.FC<Props> = ({ path, direction, reduced }) => {
  const isPhone = useIsPhone();
  const curved = !isPhone && path === "/";
  const { w, h } = useWindowSize();
  const navCover = useNavCover();

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stripCanvas, setStripCanvas] = useState<HTMLCanvasElement | null>(null);
  /** Reads --carousel-shift (App.css), so the curve sits where the carousel does. */
  const shiftProbeRef = useRef<HTMLDivElement>(null);

  // Everything that changes per frame lives here, outside React.
  const live = useRef({
    straight: curved ? 0 : 1,
    // Opening the site on Portfolio, the curved shading slides in with the
    // carousel; anywhere else it is simply there.
    arrived: curved && direction === "none" && !reduced ? 0 : 1,
    geo: null as Geometry | null,
    fadeStrip: null as HTMLCanvasElement | null,
    strip: null as HTMLCanvasElement | null,
    tweens: { straight: null as Tween | null, arrived: null as Tween | null },
    frame: 0,
  });

  const draw = () => {
    const s = live.current;
    const canvas = canvasRef.current;
    if (!canvas || !s.geo) return;
    s.fadeStrip ??= makeFadeStrip();
    drawShading(canvas, s.geo, s.fadeStrip, s.straight, s.arrived);
    if (s.strip) {
      if (s.strip.width !== canvas.width) s.strip.width = canvas.width;
      if (s.strip.height !== canvas.height) s.strip.height = canvas.height;
      const ctx = s.strip.getContext("2d");
      ctx?.clearRect(0, 0, s.strip.width, s.strip.height);
      ctx?.drawImage(canvas, 0, 0);
    }
  };

  // Runs the tweens a frame at a time until both are done.
  const run = () => {
    const s = live.current;
    if (s.frame) return;
    const tick = (now: number) => {
      s.frame = 0;
      let busy = false;
      for (const key of ["straight", "arrived"] as const) {
        const t = s.tweens[key];
        if (!t) continue;
        const p = Math.min(1, Math.max(0, (now - t.start) / t.ms));
        s[key] = lerp(t.from, t.to, t.ease(p));
        if (p >= 1) s.tweens[key] = null;
        else busy = true;
      }
      draw();
      if (busy) s.frame = requestAnimationFrame(tick);
    };
    s.frame = requestAnimationFrame(tick);
  };

  // The window's size (and with it the carousel's) decides the curve.
  useLayoutEffect(() => {
    const shift = shiftProbeRef.current?.getBoundingClientRect().height ?? 0;
    live.current.geo = measureGeometry(w, h, shift, isPhone);
    draw();
    // draw only reads refs.
     
  }, [w, h, isPhone]);

  // The copy in the navbar strip mounts once that is found.
  useLayoutEffect(() => {
    live.current.strip = stripCanvas;
    draw();
     
  }, [stripCanvas]);

  // Curved <-> straight, from wherever it is now (even mid-way).
  useEffect(() => {
    const s = live.current;
    const to = curved ? 0 : 1;
    if (s.straight === to && !s.tweens.straight) return;
    if (reduced) {
      s.tweens.straight = null;
      s.straight = to;
      draw();
      return;
    }
    s.tweens.straight = { from: s.straight, to, start: performance.now(), ms: MORPH_MS, ease: easeInOutSine };
    run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [curved, reduced]);

  // First load on Portfolio: slide in from the edges as the carousel drops in.
  useEffect(() => {
    const s = live.current;
    if (s.arrived >= 1) return;
    const timer = setTimeout(() => {
      s.tweens.arrived = { from: 0, to: 1, start: performance.now(), ms: INTRO_MS, ease: easeOutQuint };
      run();
    }, INTRO_DELAY_MS);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => () => cancelAnimationFrame(live.current.frame), []);

  return (
    <>
      {/* As wide as the window, scrollbar or not (like the background), so
          nothing shifts when a page's scrollbar comes or goes. */}
      <div aria-hidden className="fixed left-0 top-0 h-full w-screen z-[-1] pointer-events-none overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
        <div ref={shiftProbeRef} className="absolute invisible" style={{ height: "var(--carousel-shift)" }} />
      </div>
      {navCover &&
        createPortal(
          <div aria-hidden className="shade-strip">
            <canvas ref={setStripCanvas} className="absolute inset-0 h-full w-full" />
          </div>,
          navCover
        )}
    </>
  );
};

export default EdgeShades;
