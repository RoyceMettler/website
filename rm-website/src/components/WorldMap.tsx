// src/components/WorldMap.tsx
//
// The travel map: every country drawn as an SVG path, with the visited ones
// (src/travel/countries.ts) filled in and linking to their pages. It zooms
// and drags like a web map: scroll wheel, trackpad, pinch, double-click, the
// +/- buttons, and drag to move around. Small countries (Singapore) get a
// small dot while zoomed out, which fades once their real shape is big
// enough to click.

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import { select } from "d3-selection";
import { zoom as d3zoom, zoomIdentity, zoomTransform, type ZoomBehavior, type ZoomTransform } from "d3-zoom";
import type { Topology, GeometryCollection } from "topojson-specification";
import type { Feature, FeatureCollection, Geometry } from "geojson";
// The 1:50m map: detailed enough to still look right zoomed in, and it has
// small countries like Singapore. Served as its own file and only fetched
// when the travel page opens, so it doesn't add to the rest of the site.
import atlasUrl from "world-atlas/countries-50m.json?url";
import { visitedCountries } from "../travel/countries";

type CountryFeature = Feature<Geometry, { name: string }>;

const WIDTH = 960;
// Antarctica takes a lot of room and nobody has a travel story about it (yet).
const ANTARCTICA = "010";
const MAX_ZOOM = 60;
// Pins: on-screen sizes in CSS pixels, and the zoom at which they fade out
// (by then the country's own shape is the thing to click).
const PIN_DOT_PX = 3;
const PIN_HIT_PX = 9;
const PIN_FADE_ZOOM = 10;

let atlasPromise: Promise<CountryFeature[]> | null = null;
function loadCountries(): Promise<CountryFeature[]> {
  atlasPromise ??= fetch(atlasUrl)
    .then((r) => r.json())
    .then((topo: Topology<{ countries: GeometryCollection<{ name: string }> }>) => {
      const fc = feature(topo, topo.objects.countries) as FeatureCollection<Geometry, { name: string }>;
      return fc.features.filter((f) => f.id !== ANTARCTICA);
    })
    .catch((err) => {
      atlasPromise = null; // let a later visit try again
      throw err;
    });
  return atlasPromise;
}

const visitedById = new Map(visitedCountries.map((c) => [c.id, c]));
const pinned = visitedCountries.filter((c) => c.pin);

const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

const WorldMap: React.FC = () => {
  const [countries, setCountries] = useState<CountryFeature[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [hover, setHover] = useState<{ name: string; x: number; y: number } | null>(null);
  const [dragging, setDragging] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  // The two map layers (unvisited / visited countries); pins sit between.
  const layerRef = useRef<SVGGElement>(null);
  const visitedLayerRef = useRef<SVGGElement>(null);
  const pinRefs = useRef<(SVGGElement | null)[]>([]);
  const zoomRef = useRef<ZoomBehavior<SVGSVGElement, unknown> | null>(null);
  const tweenRef = useRef(0);
  // Map units per CSS pixel, so pins can keep a fixed on-screen size.
  const unitsPerPx = useRef(1);

  useEffect(() => {
    let live = true;
    loadCountries()
      .then((c) => live && setCountries(c))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, []);

  const drawing = useMemo(() => {
    if (!countries) return null;
    const fc: FeatureCollection<Geometry, { name: string }> = { type: "FeatureCollection", features: countries };
    const projection = geoNaturalEarth1().fitWidth(WIDTH, fc);
    const path = geoPath(projection);
    const [[, y0], [, y1]] = path.bounds(fc);
    projection.translate([projection.translate()[0], projection.translate()[1] - y0]);
    return {
      height: Math.ceil(y1 - y0),
      shapes: countries.map((f) => ({
        // A few shapes have no ISO code (Kosovo, N. Cyprus, ...), so the
        // React key is the name, which is unique in the data.
        key: f.properties.name,
        name: f.properties.name,
        d: path(f) ?? "",
        visited: f.id === undefined ? undefined : visitedById.get(String(f.id)),
      })),
      pins: pinned.map((c) => ({ country: c, at: projection(c.pin!) ?? [0, 0] })),
    };
  }, [countries]);

  // Put the current zoom on the map layer and re-place the pins. Done
  // directly on the elements: re-rendering 240 countries every frame of a
  // zoom would be far too slow.
  const apply = useCallback(
    (t: ZoomTransform) => {
      layerRef.current?.setAttribute("transform", t.toString());
      visitedLayerRef.current?.setAttribute("transform", t.toString());
      const fade = Math.min(1, Math.max(0, (PIN_FADE_ZOOM - t.k) / (PIN_FADE_ZOOM * 0.4)));
      drawing?.pins.forEach(({ at }, i) => {
        const el = pinRefs.current[i];
        if (!el) return;
        el.setAttribute("transform", `translate(${t.applyX(at[0])},${t.applyY(at[1])}) scale(${unitsPerPx.current})`);
        el.style.opacity = String(fade);
        el.style.pointerEvents = fade > 0.2 ? "" : "none";
      });
    },
    [drawing],
  );

  // How big the map is on screen.
  useLayoutEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      unitsPerPx.current = WIDTH / (entry.contentRect.width || WIDTH);
      apply(zoomTransform(el));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [drawing, apply]);

  // Zoom and drag.
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || !drawing) return;
    const behavior = d3zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, MAX_ZOOM])
      .translateExtent([
        [0, 0],
        [WIDTH, drawing.height],
      ])
      .extent([
        [0, 0],
        [WIDTH, drawing.height],
      ])
      // A press that moves less than this is still a click on a country.
      .clickDistance(5)
      .on("start", (e) => {
        cancelAnimationFrame(tweenRef.current);
        if (e.sourceEvent?.type === "mousedown" || e.sourceEvent?.type === "touchstart") setDragging(true);
        setHover(null);
      })
      .on("zoom", (e) => apply(e.transform))
      .on("end", () => setDragging(false));
    zoomRef.current = behavior;
    const sel = select(svg).call(behavior);
    apply(zoomTransform(svg));
    return () => {
      sel.on(".zoom", null);
      cancelAnimationFrame(tweenRef.current);
    };
  }, [drawing, apply]);

  // Smoothly move to a new zoom (the +/- and reset buttons).
  const animateTo = (target: (now: ZoomTransform) => ZoomTransform) => {
    const svg = svgRef.current;
    const behavior = zoomRef.current;
    if (!svg || !behavior) return;
    cancelAnimationFrame(tweenRef.current);
    const from = zoomTransform(svg);
    const to = target(from);
    const start = performance.now();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = (now: number) => {
      const p = reduced ? 1 : easeInOut(Math.min(1, (now - start) / 300));
      // Interpolate in log scale so zooming feels even.
      const k = from.k * (to.k / from.k) ** p;
      const x = from.x + (to.x - from.x) * p;
      const y = from.y + (to.y - from.y) * p;
      behavior.transform(select(svg), zoomIdentity.translate(x, y).scale(k));
      if (p < 1) tweenRef.current = requestAnimationFrame(step);
    };
    tweenRef.current = requestAnimationFrame(step);
  };

  // Zoom by `factor` around the middle of the map, kept inside its edges.
  const zoomBy = (factor: number) =>
    animateTo((t) => {
      const k = Math.min(MAX_ZOOM, Math.max(1, t.k * factor));
      const cx = WIDTH / 2;
      const cy = (drawing?.height ?? 0) / 2;
      const mx = t.invertX(cx);
      const my = t.invertY(cy);
      let x = cx - mx * k;
      let y = cy - my * k;
      x = Math.min(0, Math.max(WIDTH * (1 - k), x));
      y = Math.min(0, Math.max((drawing?.height ?? 0) * (1 - k), y));
      return zoomIdentity.translate(x, y).scale(k);
    });

  const showName = (name: string) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || dragging) return;
    const box = boxRef.current!.getBoundingClientRect();
    setHover({ name, x: e.clientX - box.left, y: e.clientY - box.top });
  };
  const hideName = () => setHover(null);

  return (
    <div ref={boxRef} className="relative w-full" onPointerLeave={hideName}>
      {failed ? (
        <p className="py-24 text-center text-indigo-200">The map didn't load. Try refreshing the page.</p>
      ) : !drawing ? (
        // Holds the map's space while it loads, so the page doesn't jump.
        <div className="w-full aspect-[960/470]" aria-hidden="true" />
      ) : (
        <>
          <svg
            ref={svgRef}
            viewBox={`0 0 ${WIDTH} ${drawing.height}`}
            className={`block w-full h-auto touch-none select-none rounded-2xl ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
            role="img"
            aria-label="World map. Countries I've visited are highlighted and link to their pages. Scroll or pinch to zoom, drag to move."
          >
            <g ref={layerRef}>
              {/* Countries I haven't been to, then the pins' tap targets,
                  then the countries I have been to. A pin's tap target is a
                  fixed size on screen, so zoomed out it can reach past its
                  country onto a neighbour; with visited countries drawn on
                  top of it, a tap on Thailand still goes to Thailand. */}
              {drawing.shapes.map((s) =>
                s.visited ? null : (
                  <path
                    key={s.key}
                    d={s.d}
                    vectorEffect="non-scaling-stroke"
                    onPointerMove={showName(s.name)}
                    onPointerLeave={hideName}
                    className="fill-white/15 stroke-white/25 [stroke-width:0.5]"
                  />
                ),
              )}
            </g>
            {drawing.pins.map(({ country }, i) => (
              <g key={country.slug} ref={(el) => void (pinRefs.current[i] = el)} className="transition-opacity duration-200">
                <Link
                  to={`/travel/${country.slug}`}
                  aria-label={country.name}
                  draggable={false}
                  onPointerMove={showName(country.name)}
                  onPointerLeave={hideName}
                  className="outline-none"
                >
                  <circle r={PIN_HIT_PX} className="fill-transparent cursor-pointer" />
                  <circle r={PIN_DOT_PX} className="fill-indigo-300 stroke-indigo-950/70 cursor-pointer" strokeWidth={1} />
                </Link>
              </g>
            ))}
            <g ref={visitedLayerRef}>
              {drawing.shapes.map((s) =>
                s.visited ? (
                  <Link
                    key={s.key}
                    to={`/travel/${s.visited.slug}`}
                    aria-label={s.visited.name}
                    draggable={false}
                    onPointerMove={showName(s.visited.name)}
                    onPointerLeave={hideName}
                    className="group outline-none"
                  >
                    <path
                      d={s.d}
                      vectorEffect="non-scaling-stroke"
                      className="fill-indigo-400 stroke-indigo-950/60 [stroke-width:0.5] transition-colors duration-150 group-hover:fill-indigo-200 group-focus-visible:fill-indigo-200 cursor-pointer"
                    />
                  </Link>
                ) : null,
              )}
            </g>
          </svg>

          <div className="absolute right-3 top-3 phone:right-1.5 phone:top-1.5 flex flex-col overflow-hidden rounded-lg border border-white/15 bg-black/70 text-white shadow-lg backdrop-blur-sm">
            {[
              { label: "Zoom in", text: "+", onClick: () => zoomBy(2) },
              { label: "Zoom out", text: "−", onClick: () => zoomBy(0.5) },
              { label: "Reset map", text: "⟲", onClick: () => animateTo(() => zoomIdentity) },
            ].map((b, i) => (
              <button
                key={b.label}
                type="button"
                aria-label={b.label}
                title={b.label}
                onClick={b.onClick}
                className={`h-9 w-9 phone:h-7 phone:w-7 phone:text-base text-lg leading-none hover:bg-white/15 focus-visible:bg-white/15 outline-none ${i ? "border-t border-white/15" : ""}`}
              >
                {b.text}
              </button>
            ))}
          </div>
        </>
      )}

      {hover && (
        <div
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-md bg-black/85 px-2 py-1 font-sans text-sm text-white whitespace-nowrap"
          style={{ left: hover.x, top: hover.y - 10 }}
        >
          {hover.name}
        </div>
      )}
    </div>
  );
};

export default WorldMap;
