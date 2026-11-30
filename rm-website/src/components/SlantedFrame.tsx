// src/components/SlantedFrame.tsx
//
// A frame cut to a parallelogram with rounded corners: the sides are
// straight up and down, and the top and bottom edges slope up to the right
// at the same angle as the line of rocks in the hero photo
// (/assets/busan.jpg), measured at about 2.8 degrees. No border or shadow;
// the cut is the frame.
//
// A rounded cut needs the frame's size in pixels, so the frame is measured
// (and measured again whenever it changes size).

import React, { useLayoutEffect, useRef, useState } from "react";

const ANGLE_DEG = 2.8;
// How far an edge rises per pixel across.
const SLOPE = Math.tan((ANGLE_DEG * Math.PI) / 180);
// Corner radius; smaller frames (the phone hero) get a bit less.
const RADIUS = 16;

type Pt = [number, number];

const n2 = (v: number) => v.toFixed(2);

/** A closed path through the corners `pts` (clockwise on screen), with each
 *  corner rounded off to radius `r`. */
function roundedPath(pts: Pt[], r: number): string {
  let d = "";
  pts.forEach(([x, y], i) => {
    const [px, py] = pts[(i + pts.length - 1) % pts.length];
    const [nx, ny] = pts[(i + 1) % pts.length];
    const ax = px - x, ay = py - y, al = Math.hypot(ax, ay);
    const bx = nx - x, by = ny - y, bl = Math.hypot(bx, by);
    // The arc meets each edge this far from the corner.
    const t = r / Math.tan(Math.acos((ax * bx + ay * by) / (al * bl)) / 2);
    d +=
      `${i ? "L" : "M"}${n2(x + (ax / al) * t)} ${n2(y + (ay / al) * t)}` +
      `A${n2(r)} ${n2(r)} 0 0 1 ${n2(x + (bx / bl) * t)} ${n2(y + (by / bl) * t)}`;
  });
  return d + "Z";
}

type Props = {
  /** Size and layout of the frame (the content fills it). Give it a width. */
  className?: string;
  children: React.ReactNode;
};

const SlantedFrame: React.FC<Props> = ({ className = "", children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      // The layout size, unaffected by any transform on the way up (the
      // card's fade-in, the home page's zoom), which is what the cut is
      // drawn in.
      const cs = getComputedStyle(el);
      const w = parseFloat(cs.width);
      const h = parseFloat(cs.height);
      if (!(w > 0 && h > 0)) return;
      setSize((s) => (s && s.w === w && s.h === h ? s : { w, h }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  let clipPath = "inset(50%)"; // until measured, which happens before the first paint
  if (size) {
    const { w, h } = size;
    const drop = w * SLOPE;
    const r = Math.min(RADIUS, w * 0.05, (h - drop) / 3);
    clipPath = `path("${roundedPath([[0, drop], [w, 0], [w, h - drop], [0, h]], r)}")`;
  }

  return (
    <div ref={ref} className={className}>
      <div className="h-full w-full overflow-hidden" style={{ clipPath }}>
        {children}
      </div>
    </div>
  );
};

export default SlantedFrame;
