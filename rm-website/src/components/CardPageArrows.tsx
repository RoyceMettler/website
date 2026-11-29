// src/components/CardPageArrows.tsx
//
// The arrows at the sides of each card page (a page the carousel links to):
// the left one goes to the card before it on the carousel, the right one to
// the card after it, wrapping round at the ends. The page then slides out
// sideways and the other one slides in (PageTransition's "toNext"/"toPrev").
//
// Rendered once, outside the pages, so the arrows stay put while the pages
// slide under them. They only fade, out when you leave the card pages (for
// Portfolio or About) and in when you arrive at one.

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { cardPageNeighbors, type CardPage } from "./CardList";
import { leaveSeconds, type Direction } from "./PageTransition";

const Arrow: React.FC<{ page: CardPage; side: "left" | "right" }> = ({ page, side }) => {
  const left = side === "left";
  return (
    <Link
      to={page.link}
      aria-label={`${left ? "Previous" : "Next"}: ${page.name}`}
      // In the page's side margin, half way down the window. Phones: 30px,
      // 4px from the edge (pages have 48px margins there); larger screens:
      // 44px, centred 48px in.
      className={`group pointer-events-auto absolute top-1/2 -translate-y-1/2 ${
        left ? "left-1 md:left-[26px]" : "right-1 md:right-[26px]"
      } flex size-[30px] md:size-11 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white/80 shadow-lg backdrop-blur-sm transition-colors duration-200 hover:border-indigo-300/40 hover:bg-black/70 hover:text-indigo-300`}
    >
      <svg
        viewBox="0 0 24 24"
        className="size-4 md:size-5"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.25}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d={left ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
      </svg>
      {/* Where it goes, on hover (mouse only). */}
      <span
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 ${
          left ? "left-full ml-3" : "right-full mr-3"
        } whitespace-nowrap rounded-md bg-black/85 px-2.5 py-1 font-sans text-sm text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100`}
      >
        {page.name}
      </span>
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
  return (
    <div
      // Its own layer over the page (z-30, under the navbar's z-50). As wide
      // as the window, scrollbar or not, like the pages (see App.tsx), so the
      // arrows sit in the same margins the pages leave for them.
      className="fixed left-0 top-0 h-full w-screen z-30 pointer-events-none"
      style={{
        opacity: visible ? 1 : 0,
        visibility: visible ? "visible" : "hidden",
        transition: visible
          ? `opacity 0.25s ease-out ${delay}s, visibility 0s linear ${delay}s`
          : "opacity 0.15s ease-in, visibility 0s linear 0.15s",
      }}
    >
      <Arrow page={neighbors.prev} side="left" />
      <Arrow page={neighbors.next} side="right" />
    </div>
  );
};

export default CardPageArrows;
