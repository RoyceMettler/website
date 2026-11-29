// src/components/CardPageArrows.tsx
//
// The arrows on each card page (a page the carousel links to): the left one
// goes to the card before it on the carousel, the right one to the card
// after it, wrapping round at the ends. The page then slides out sideways and
// the other one slides in (PageTransition's "toNext"/"toPrev").
//
// Larger screens: one arrow in each side margin, half way down the window.
// Phones: both in a bar along the bottom of the screen, styled like the
// navbar's strip at the top.
//
// Rendered once, outside the pages, so the arrows stay put while the pages
// slide under them. They only fade, out when you leave the card pages (for
// Portfolio or About) and in when you arrive at one.

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { cardPageNeighbors, type CardPage } from "./CardList";
import { leaveSeconds, type Direction } from "./PageTransition";

const Arrow: React.FC<{
  page: CardPage;
  side: "left" | "right";
  /** Where it sits and how big its clickable box is. */
  className: string;
  /** The chevron's size. */
  iconClassName: string;
  /** Show where it goes on hover (larger screens). */
  tooltip?: boolean;
}> = ({ page, side, className, iconClassName, tooltip = false }) => {
  const left = side === "left";
  const chevron = (className: string) => (
    <svg
      viewBox="0 0 24 24"
      className={`absolute inset-0 size-full ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={left ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
  return (
    <Link
      to={page.link}
      aria-label={`${left ? "Previous" : "Next"}: ${page.name}`}
      className={`group pointer-events-auto flex items-center justify-center ${className}`}
    >
      {/* Just the chevron. On hover it grows to 125% with the cards' timing
          (600ms, ease-in-out) and turns indigo. Smoothly, like the cards:
          it is drawn once, on a layer of its own, and only that layer is
          scaled. The colour change is a second, indigo chevron fading in
          on top, because animating the colour itself redrew the chevron on
          every frame of the grow, which made it look choppy. */}
      <span
        className={`relative block ${iconClassName} [will-change:transform] [transition:transform_600ms_cubic-bezier(0.4,0,0.2,1)] group-hover:[transform:scale(1.25)]`}
      >
        {chevron("text-white/80")}
        {chevron("text-indigo-300 opacity-0 transition-opacity duration-200 group-hover:opacity-100")}
      </span>
      {tooltip && (
        <span
          className={`pointer-events-none absolute top-1/2 -translate-y-1/2 ${
            left ? "left-full ml-3" : "right-full mr-3"
          } whitespace-nowrap rounded-md bg-black/85 px-2.5 py-1 font-sans text-sm text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100`}
        >
          {page.name}
        </span>
      )}
    </Link>
  );
};

type Props = {
  /** Normalized path of the page being shown. */
  path: string;
  direction: Direction;
  reduced: boolean;
};

const CardPageArrows: React.FC<Props> = ({ path, direction, reduced }) => {
  const visible = cardPageNeighbors(path) !== null;
  // While they fade out, the arrows keep pointing where they did on the last
  // card page shown.
  const [cardPath, setCardPath] = useState<string | null>(visible ? path : null);
  if (visible && cardPath !== path) setCardPath(path);
  const neighbors = cardPath === null ? null : cardPageNeighbors(cardPath);
  if (!neighbors) return null;

  // A CSS transition rather than framer-motion: framer put the opacity back
  // to 1 for a frame at the end of the fade-out, which flashed the arrows.
  // Coming in, they wait for the page we came from to leave; going, they
  // turn hidden (and unclickable) once faded. Opening the site on a card
  // page, they are simply there.
  const delay = leaveSeconds(direction, reduced);
  const fade: React.CSSProperties = {
    opacity: visible ? 1 : 0,
    visibility: visible ? "visible" : "hidden",
    transition: visible
      ? `opacity 0.25s ease-out ${delay}s, visibility 0s linear ${delay}s`
      : "opacity 0.15s ease-in, visibility 0s linear 0.15s",
  };

  return (
    <>
      {/* Larger screens. Its own layer over the page (z-30, under the
          navbar's z-50), as wide as the window, scrollbar or not, like the
          pages (see App.tsx), so the arrows sit in the margins the pages
          leave for them, centred 48px in from each side. */}
      <div className="fixed left-0 top-0 h-full w-screen z-30 pointer-events-none phone:hidden" style={fade}>
        <Arrow
          page={neighbors.prev}
          side="left"
          tooltip
          className="absolute left-5 top-1/2 -translate-y-1/2 size-14"
          iconClassName="size-14"
        />
        <Arrow
          page={neighbors.next}
          side="right"
          tooltip
          className="absolute right-5 top-1/2 -translate-y-1/2 size-14"
          iconClassName="size-14"
        />
      </div>

      {/* Phones: a bar along the bottom (3rem tall; pages leave room for it),
          dark and blurred like the navbar's strip at the top. */}
      <div
        className="hidden phone:flex fixed inset-x-0 bottom-0 z-30 h-12 items-center justify-between px-2 bg-black/60 backdrop-blur-md border-t border-white/10"
        style={fade}
      >
        <Arrow page={neighbors.prev} side="left" className="size-11" iconClassName="size-10" />
        <Arrow page={neighbors.next} side="right" className="size-11" iconClassName="size-10" />
      </div>
    </>
  );
};

export default CardPageArrows;
