// ScrollIndicator.tsx

import React, { useEffect, useRef, useState } from 'react';

interface ScrollIndicatorProps {
  scrollPosition: number;
  /** Apply the opacity at once instead of fading to it. */
  instant?: boolean;
}

// How close the intro card may come to the hint before the hint fades out:
// far enough that it is gone before they touch. (A card that fits its room
// stays 28px clear of the hint; see HERO_BOTTOM in HeroSection.)
const GAP_PX = 24;

const ScrollIndicator: React.FC<ScrollIndicatorProps> = ({ scrollPosition, instant = false }) => {
  const ref = useRef<HTMLDivElement>(null);
  // On a very short window the intro card reaches down to where the hint
  // sits; the hint then fades out rather than drawing over the card.
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const hint = ref.current;
    if (!hint) return;
    let frame = 0;
    const check = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const card = document.querySelector('[data-hero-card]');
        if (!card) return setBlocked(false);
        const c = card.getBoundingClientRect();
        const h = hint.getBoundingClientRect();
        setBlocked(
          h.top < c.bottom + GAP_PX &&
            h.bottom > c.top &&
            h.left < c.right &&
            h.right > c.left
        );
      });
    };
    check();
    // The card's size and place follow the window; it also settles into
    // place after its fade-in, and lifts away as the page scrolls.
    const card = document.querySelector('[data-hero-card]');
    const ro = new ResizeObserver(check);
    if (card) ro.observe(card);
    window.addEventListener('resize', check);
    window.addEventListener('scroll', check, { passive: true });
    const settle = window.setTimeout(check, 1200);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener('resize', check);
      window.removeEventListener('scroll', check);
      window.clearTimeout(settle);
    };
  }, []);

  const opacity = blocked ? 0 : Math.max(0, 1 - scrollPosition / 200);

  return (
    <div
      ref={ref}
      // Getting out of the card's way is quick, so the hint is gone before
      // the card reaches it even while the window is being dragged shorter.
      className={`fixed bottom-10 left-1/2 transform -translate-x-1/2 z-30 pointer-events-none ${
        instant ? '' : `transition-opacity ${blocked ? 'duration-150' : 'duration-300'}`
      }`}
      style={{ opacity }}
    >
      <div className="flex flex-col items-center text-white">
        <p className="font-sans text-sm font-medium">Scroll Down</p>
      </div>
    </div>
  );
};

export default ScrollIndicator;
