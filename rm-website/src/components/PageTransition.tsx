// src/components/PageTransition.tsx
//
// Directional page transitions. Portfolio ("/") sits above every other page:
//   "/"   -> lower : Portfolio leaves upward, the new page rises from below.
//   lower -> "/"   : the page leaves downward, Portfolio drops in from above.
//   lower -> lower : a short crossfade with a small vertical nudge, except
//   card page -> the next/previous card page (the side arrows): the page
//   leaves to the left/right and the other one comes in from the other side.
// Direction is derived from the two paths, never from history, so Back and
// Forward behave the same as clicking a link. A direct load plays nothing.

import React, { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useIsPresent, type Transition, type Variants } from "framer-motion";
import ScrollManager from "./ScrollManager";
import { cardPageStep } from "./CardList";
import { pageTop } from "../utils/dom";

export type Direction = "none" | "toLower" | "toHome" | "lateral" | "toNext" | "toPrev";
export type TransitionCustom = { direction: Direction; reduced: boolean };

/** "/multimania/" and "/multimania" are the same page. */
export const normalizePath = (path: string) => path.replace(/\/+$/, "") || "/";

export function getDirection(from: string | null, to: string): Direction {
  if (from === null || from === to) return "none";
  if (from === "/") return "toLower";
  if (to === "/") return "toHome";
  const step = cardPageStep(from, to);
  if (step === 1) return "toNext";
  if (step === -1) return "toPrev";
  return "lateral";
}

// The slides: leaving accelerates away, arriving decelerates into place.
export const EXIT_SECONDS = 0.35;
export const EXIT_EASE = [0.55, 0, 1, 0.45] as const;
export const ENTER_SECONDS = 0.5;
export const ENTER_EASE = [0.22, 1, 0.36, 1] as const;
const FADE_OUT_SECONDS = 0.15;
export const REDUCED_SECONDS = 0.2;

const EXIT: Transition = { duration: EXIT_SECONDS, ease: EXIT_EASE };
const ENTER: Transition = { duration: ENTER_SECONDS, ease: ENTER_EASE };
const FADE_OUT: Transition = { duration: FADE_OUT_SECONDS, ease: "easeIn" };
const FADE_IN: Transition = { duration: 0.25, ease: "easeOut" };
const REDUCED: Transition = { duration: REDUCED_SECONDS, ease: "linear" };

/** How long the page that is leaving takes to go, in seconds. */
export function leaveSeconds(direction: Direction, reduced: boolean): number {
  if (direction === "none") return 0;
  if (reduced) return REDUCED_SECONDS;
  return direction === "lateral" ? FADE_OUT_SECONDS : EXIT_SECONDS;
}

// Wrapper around a lower page's content. Only lower pages get a transform
// here: a transform on an ancestor of Portfolio's fixed layers would make
// them position against the wrapper instead of the viewport.
const lowerPageVariants: Variants = {
  initial: ({ direction, reduced }: TransitionCustom) =>
    direction === "none"
      ? { opacity: 1, x: "0vw", y: "0vh" }
      : reduced
        ? { opacity: 0, x: "0vw", y: "0vh" }
        : direction === "lateral"
          ? { opacity: 0, x: "0vw", y: "1.5vh" }
          : direction === "toNext"
            ? { opacity: 1, x: "100vw", y: "0vh" }
            : direction === "toPrev"
              ? { opacity: 1, x: "-100vw", y: "0vh" }
              : { opacity: 1, x: "0vw", y: "100vh" },
  enter: ({ direction, reduced }: TransitionCustom) => ({
    opacity: 1,
    x: "0vw",
    y: "0vh",
    transition: reduced ? REDUCED : direction === "lateral" ? FADE_IN : ENTER,
  }),
  exit: ({ direction, reduced }: TransitionCustom) =>
    reduced
      ? { opacity: 0, transition: REDUCED }
      : direction === "toHome"
        ? { y: "100vh", transition: EXIT }
        : direction === "toNext"
          ? { x: "-100vw", transition: EXIT }
          : direction === "toPrev"
            ? { x: "100vw", transition: EXIT }
            : { opacity: 0, y: "-1.5vh", transition: FADE_OUT },
};

// Portfolio's wrapper only ever fades (reduced motion); the slide is done by
// HomePage's fixed layer using `homeLayerVariants`.
const homePageVariants: Variants = {
  initial: ({ direction, reduced }: TransitionCustom) => ({
    opacity: reduced && direction !== "none" ? 0 : 1,
  }),
  enter: { opacity: 1, transition: REDUCED },
  exit: ({ reduced }: TransitionCustom) =>
    reduced ? { opacity: 0, transition: REDUCED } : {},
};

export const homeLayerVariants: Variants = {
  initial: ({ direction, reduced }: TransitionCustom) => ({
    y: direction === "toHome" && !reduced ? "-100vh" : "0vh",
  }),
  enter: { y: "0vh", transition: ENTER },
  exit: ({ reduced }: TransitionCustom) =>
    reduced ? {} : { y: "-100vh", transition: EXIT },
};

type PageTransitionState = TransitionCustom & {
  /** True the first time this page is shown since the site was loaded. */
  firstVisit: boolean;
};

const PageTransitionContext = createContext<PageTransitionState>({
  direction: "none",
  reduced: false,
  firstVisit: true,
});

export const usePageTransition = () => useContext(PageTransitionContext);

// Pages shown so far since the site was loaded (a reload starts over). A
// page's own fade-ins play on its first visit only.
const visitedPages = new Set<string>();

/**
 * `initial`/`animate` for a page's staggered fade-in container (children use
 * "hidden"/"show" variants). First visit: the fade-in starts as soon as the
 * page mounts, so it plays while the page slides in rather than after a
 * blank pause. Later visits: everything is simply there.
 */
export function usePageSpawn() {
  const { firstVisit } = useContext(PageTransitionContext);
  return { initial: firstVisit ? "hidden" : false, animate: "show" } as const;
}

/** Clip `el` to the part of it that is on screen right now. */
const clipToViewport = (el: HTMLElement) => {
  const top = Math.max(0, window.scrollY - pageTop(el));
  const bottom = `max(0px, calc(100% - ${top + window.innerHeight}px))`;
  el.style.clipPath = `inset(${top}px 0 ${bottom} 0)`;
};

/**
 * For a sliding element that is in the normal page flow (not position:fixed):
 * while it slides out, and while it slides in at a scrolled position, show
 * only the one screenful that is (or will be) in view. Otherwise a long page
 * drags the content above or below the viewport through view during the
 * slide, which reads as a scroll rather than the page leaving or arriving.
 */
export function useViewportSliceClip(
  ref: React.RefObject<HTMLElement | null>,
  enabled = true,
  /** False for a layer mounted after the page arrived (layout switch). */
  arriving = true
) {
  const isPresent = useIsPresent();
  const { direction, reduced } = useContext(PageTransitionContext);
  const leaving = useRef(false);

  // Arriving from above (Portfolio coming back), possibly at a scrolled
  // position: ScrollManager has already set the scroll (its layout effect runs
  // first), so clip to the slice the page lands on. Pages rising from below
  // always arrive at the top and need no clip.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!enabled || !arriving || !el || direction !== "toHome" || reduced) return;
    clipToViewport(el);
    // Lift it once the slide is done, or as soon as the visitor scrolls.
    const unclip = () => {
      if (!leaving.current) el.style.clipPath = "";
      cleanup();
    };
    const timer = setTimeout(unclip, (ENTER_SECONDS + 0.1) * 1000);
    const cleanup = () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", unclip);
      window.removeEventListener("touchmove", unclip);
    };
    window.addEventListener("scroll", unclip, { passive: true });
    window.addEventListener("touchmove", unclip, { passive: true });
    return cleanup;
    // Mount only: the slice is fixed when the page arrives.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Leaving: freeze the slice that is on screen when the exit starts.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!enabled || isPresent || !el) return;
    leaving.current = true;
    clipToViewport(el);
    // If the page comes back mid-exit (navigating straight back), unclip.
    return () => {
      leaving.current = false;
      el.style.clipPath = "";
    };
  }, [enabled, isPresent, ref]);
}

type Props = {
  /** Normalized path of the page this wrapper shows. */
  path: string;
  /** Normalized path of the page we came from, or null on a direct load. */
  from: string | null;
  direction: Direction;
  reduced: boolean;
  children: React.ReactNode;
};

const PageTransition: React.FC<Props> = ({ path, from, direction, reduced, children }) => {
  const [firstVisit] = useState(() => !visitedPages.has(path));
  useEffect(() => {
    visitedPages.add(path);
  }, [path]);
  const custom: TransitionCustom = { direction, reduced };
  const isHome = path === "/";
  const ref = useRef<HTMLDivElement>(null);
  // Lower pages slide this wrapper. Portfolio's wrapper never moves (its
  // layers do), so it must not be clipped either.
  useViewportSliceClip(ref, !isHome);

  return (
    <PageTransitionContext.Provider value={{ ...custom, firstVisit }}>
      <motion.div
        ref={ref}
        custom={custom}
        variants={isHome ? homePageVariants : lowerPageVariants}
        initial="initial"
        animate="enter"
        exit="exit"
      >
        {/* Mounts with the page, i.e. after the previous page's exit, so the
            scroll reset never jumps the outgoing page. Must stay before
            `children` so its layout effect runs before the page's effects. */}
        <ScrollManager path={path} from={from} />
        {children}
      </motion.div>
    </PageTransitionContext.Provider>
  );
};

export default PageTransition;
