// src/components/carouselGeometry.ts
//
// The carousel's 3D layout in one place. Carousel3D and Card build the ring
// from these numbers, and EdgeShades uses the same numbers to work out where
// the ring's top and bottom edges land on screen, so the background shading
// can follow them. Change the ring here and both follow.

/** The window width everything below is sized for; the carousel scales with the window's width. */
export const BASE_VIEWPORT_WIDTH = 1920;
/** The carousel's height (CSS px) at that width. */
export const BASE_CONTAINER_HEIGHT = 900;
/** The ring's radius (world units) at that width. */
export const BASE_RADIUS = 100;
/** The ring is tilted this far (degrees) about the line of sight. */
export const TILT_DEG = -5;
/** The camera: on the ring's axis, inside it, looking along the axis... */
export const CAMERA_Z = 10;
/** ...with this vertical field of view (degrees). */
export const CAMERA_FOV = 32;
/** A card's size in CSS px at the design width. */
export const CARD_BASE_WIDTH = 1800;
export const CARD_BASE_HEIGHT = 1200;

/** drei's <Html transform> (default distanceFactor of 10) draws 1 CSS px as 10/400 world units. */
const HTML_UNITS_PER_PX = 10 / 400;
/** A hovered card grows this much (Card's scale-105). */
const CARD_HOVER_SCALE = 1.05;

/** The carousel's box (CSS px) for a window this wide: the window's width, and a height in proportion. */
export const carouselBoxHeight = (windowWidth: number) =>
  (BASE_CONTAINER_HEIGHT * windowWidth) / BASE_VIEWPORT_WIDTH;

/**
 * The ring's top edge (`side` 1) or bottom edge (`side` -1) as the camera
 * sees it, in the carousel's own box (CSS px, 0,0 at its top left) for a
 * window `windowWidth` px wide: points from left to right, reaching well past
 * both sides of the box. This is the line the cards' top (or bottom) edges
 * run along as the ring turns, with room for a hovered card.
 */
export function ringEdge(windowWidth: number, side: 1 | -1): [number, number][] {
  const f = windowWidth / BASE_VIEWPORT_WIDTH;
  const width = windowWidth;
  const height = carouselBoxHeight(windowWidth);
  const radius = BASE_RADIUS * f;
  const y = (side * CARD_BASE_HEIGHT * f * HTML_UNITS_PER_PX * CARD_HOVER_SCALE) / 2;
  const tilt = (TILT_DEG * Math.PI) / 180;
  const tanHalf = Math.tan((CAMERA_FOV * Math.PI) / 360);
  const aspect = width / height;

  const points: [number, number][] = [];
  // The camera sees the far side of the ring: about 70 degrees of it spans
  // the window, so 160 degrees reaches well past both sides.
  const STEPS = 240;
  for (let i = 0; i <= STEPS; i++) {
    const a = Math.PI + ((2 * i) / STEPS - 1) * ((80 * Math.PI) / 180);
    const x = radius * Math.sin(a);
    const z = radius * Math.cos(a);
    // The tilt turns the ring about the line of sight.
    const xt = x * Math.cos(tilt) - y * Math.sin(tilt);
    const yt = x * Math.sin(tilt) + y * Math.cos(tilt);
    const depth = CAMERA_Z - z;
    if (depth <= 0.001) continue;
    points.push([
      ((xt / (depth * tanHalf * aspect) + 1) / 2) * width,
      ((1 - yt / (depth * tanHalf)) / 2) * height,
    ]);
  }
  return points.sort((p, q) => p[0] - q[0]);
}
