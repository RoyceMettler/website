// src/components/HeroSection.tsx

import React, { useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import SlantedFrame from "./SlantedFrame";

/**
 * The photo. If it is already loaded when the card mounts it is simply there
 * (and takes part in the card's fade-in); if it is still downloading, it
 * fades in when it arrives instead of popping into an empty frame.
 */
const HeroPhoto: React.FC = () => {
  const ref = useRef<HTMLImageElement>(null);
  const [state, setState] = useState<"pending" | "ready" | "late">("pending");
  useLayoutEffect(() => {
    if (ref.current?.complete) setState("ready");
  }, []);
  const arrived = () => setState((s) => (s === "pending" ? "late" : s));

  return (
    <img
      ref={ref}
      src="/assets/busan.jpg"
      alt="Royce Mettler"
      onLoad={arrived}
      onError={arrived}
      className={`w-full h-full object-cover ${
        state === "pending"
          ? "opacity-0"
          : state === "late"
            ? "opacity-100 transition-opacity duration-500"
            : "opacity-100"
      }`}
    />
  );
};

// Desktop: the card sits between the top of the page content (just under
// the navbar) and this margin above the bottom of the window (--hero-bottom
// in App.css, 5.5rem). The margin leaves room for the "Scroll Down" hint
// (ScrollIndicator, bottom-10) with a clear gap above it, so the hint can
// fade out before the card ever reaches it on a window too short for the
// card.
const HERO_BOTTOM = "var(--hero-bottom)";

// Desktop card sizes, all following the window's height:
//   --hero-room         the height the card can use
//   --hero-pad          its top and bottom padding (the sides stay put, so
//                       nothing moves sideways as the window's height changes)
//   --hero-photo-max-h  the tallest the photo can be and still fit
const DESKTOP_SIZES = {
  "--hero-room": `calc(100vh - var(--page-top) - ${HERO_BOTTOM})`,
  "--hero-pad": "clamp(1.25rem, 5.5vh, 4rem)",
  "--hero-photo-max-h": "calc(var(--hero-room) - 2 * var(--hero-pad))",
} as React.CSSProperties;

type HeroCardProps = {
  /** The phone version, which sits in the normal page flow. */
  compact?: boolean;
  /** Play the fade-in (first load of the site); otherwise it is simply there. */
  spawn?: boolean;
};

/**
 * The intro card. The default is the large desktop card that HeroSection
 * floats over the carousel. With `spawn`, the whole card fades up into place
 * as one piece.
 */
export const HeroCard: React.FC<HeroCardProps> = ({ compact = false, spawn = false }) => (
  <motion.div
    initial={spawn ? { opacity: 0, y: 20 } : false}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, ease: "easeOut" }}
    // Desktop: the card has to fit in the window's height (see HeroSection),
    // so its top/bottom padding and text scale down with the window's height
    // (vh), and the photo gets cropped shorter. Each tops out at the card's
    // full size, which tall windows get. Nothing depends on the height
    // sideways: the text and the photo split the card's width evenly, with
    // the gap between them in the middle, whatever the window's height.
    style={compact ? undefined : DESKTOP_SIZES}
    // ScrollIndicator looks for the desktop card, to stay out of its way.
    data-hero-card={compact ? undefined : ""}
    className={
      compact
        ? "w-full bg-black/80 p-6 rounded-3xl shadow-2xl"
        : "w-[min(90vw,theme(maxWidth.6xl))] mx-auto bg-black/80 px-16 py-[var(--hero-pad)] rounded-3xl shadow-2xl pointer-events-auto"
    }
  >
    <div className={`flex flex-col-reverse md:flex-row items-center ${compact ? "gap-6" : "gap-16"}`}>
      <div
        // Desktop: the text's sizes also follow this column's width (cqw), so
        // on a narrow window (a tablet) they shrink to fit it rather than
        // wrapping into a tall, thin column: the name stays on one line and
        // the paragraph keeps a comfortable line length. On wide windows the
        // height (vh) is what limits them.
        className={`flex-1 min-w-0 text-left text-white ${compact ? "" : "@container"}`}
      >
        <p className={compact ? "text-base text-white/80 mb-1" : "text-[clamp(0.875rem,min(2.2vh,6.25cqw),1.25rem)] text-white/80 mb-[clamp(0.125rem,0.9vh,0.5rem)]"}>
          Hi, I’m
        </p>
        <h1
          className={
            compact
              ? "text-4xl font-bold leading-tight mb-3 -ml-0.5"
              : "text-[clamp(1.75rem,min(6.5vh,13.5cqw),3.75rem)] font-bold leading-tight mb-[clamp(0.25rem,1.6vh,1rem)] -ml-0.5"
          }
        >
          Royce Mettler
        </h1>
        <h2
          className={
            compact
              ? "text-xl text-indigo-300 font-medium mb-4"
              : "text-[clamp(1rem,min(3.3vh,7cqw),1.875rem)] text-indigo-300 font-medium mb-[clamp(0.5rem,2.6vh,1.5rem)]"
          }
        >
          Product Operations Manager at Surge AI
        </h2>
        <p className={compact ? "text-base text-gray-300" : "text-[clamp(0.8125rem,min(2.2vh,6.25cqw),1.25rem)] text-gray-300 max-w-prose"}>
          I build agentic coding datasets for frontier AI labs at Surge AI, along
          with the agent tooling that produces and checks them. Before that I was an
          AI engineer at Vitu, and I graduated from Northwestern with a double major
          in computer science and math, concentrating in AI. Welcome to my site!
        </p>
      </div>

      <SlantedFrame
        className={
          compact
            ? "shrink-0 w-full max-w-60 aspect-[4/5]"
            : // Half of the row after the gap (gap-16 = 4rem), the text
              // taking the other half. A 4:5 portrait when there's room; on a
              // shorter window it gets shorter instead, cropping the photo
              // from the top and bottom, but never narrower.
              "shrink-0 w-[calc((100%-4rem)/2)] aspect-[4/5] max-h-[var(--hero-photo-max-h)]"
        }
      >
        <HeroPhoto />
      </SlantedFrame>
    </div>
  </motion.div>
);

/** Desktop: the intro card fixed in the middle of the space between the
 *  navbar and the bottom margin, lifting and fading out as you scroll down
 *  to the carousel. */
const HeroSection: React.FC<{ scrollPosition: number; spawn?: boolean }> = ({
  scrollPosition,
  spawn = false,
}) => {
  const translateY = -scrollPosition * 2;
  const opacity = Math.max(0, 1 - scrollPosition / 300);

  return (
    <div
      // "safe center": centred in its room when it fits; on a window too
      // short for it, it starts at the top of the room and runs off the
      // bottom of the window, rather than up under the navbar.
      className="fixed inset-x-0 flex [align-items:safe_center] justify-center pointer-events-none z-20"
      style={{
        top: "var(--page-top)",
        bottom: HERO_BOTTOM,
        transform: `translateY(${translateY}px)`,
        opacity,
        transition: "transform 0.1s ease-out, opacity 0.1s ease-out",
      }}
    >
      <HeroCard spawn={spawn} />
    </div>
  );
};

export default HeroSection;
