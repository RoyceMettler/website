// src/hooks/useScrollProgress.tsx

import { useLayoutEffect, useState } from 'react';

export function useScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrollOpacity, setScrollOpacity] = useState(0);

  // A layout effect, so the starting position is applied before the first
  // paint (the page may arrive already scrolled down to the carousel).
  useLayoutEffect(() => {
    const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;
    // Whether the page was last left scrolled all the way down, at the carousel.
    let atBottom = false;

    const update = () => {
      const scrollY = window.scrollY;
      const max = maxScroll();
      setScrollProgress(max > 0 ? Math.min(scrollY / max, 1) : 0);
      setScrollOpacity(scrollY);
    };

    const onScroll = () => {
      const max = maxScroll();
      atBottom = max > 0 && window.scrollY >= max - 2;
      update();
    };

    // The page's height follows the window's, so a resize changes how far it
    // scrolls. Shrinking the window pulls the scroll back with it; growing it
    // again would leave the page short of the bottom, and the hero part way
    // back in. So the page stays at the bottom if it was there. Either way the
    // progress is read again, since it changes with the page's height.
    const onResize = () => {
      const max = maxScroll();
      if (atBottom && max > 0 && window.scrollY < max - 2) {
        window.scrollTo({ top: max, behavior: 'auto' });
      }
      update();
    };

    window.addEventListener('scroll', onScroll);
    window.addEventListener('resize', onResize);
    // Read the starting position too: ScrollManager may already have scrolled
    // (e.g. back to the carousel) before this listener existed.
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return { scrollProgress, scrollOpacity };
}
