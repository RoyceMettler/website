// src/pages/HomePage.tsx

import HeroSection from '../components/HeroSection';
import { CarouselSlot } from '../components/CarouselKeepAlive';
import ScrollIndicator from '../components/ScrollIndicator';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { homeLayerVariants, usePageTransition } from '../components/PageTransition';
import { useInitialAnimations } from '../hooks/useInitialAnimations';
import { useScrollProgress } from '../hooks/useScrollProgress';
import { useIsPhone } from '../hooks/useMediaQuery';
import PhoneHome from './PhoneHome';

/** Phones get a plain list of project cards; everything else the 3D carousel. */
function HomePage() {
  const isPhone = useIsPhone();
  // A layout swapped in later (rotating a tablet, resizing across the phone
  // breakpoint) must not replay the page's arrival slide or the intro.
  const [firstLayout] = useState(isPhone);
  const [swapped, setSwapped] = useState(false);
  if (!swapped && isPhone !== firstLayout) setSwapped(true);
  const relayout = swapped || isPhone !== firstLayout;
  return isPhone ? <PhoneHome relayout={relayout} /> : <DesktopHome relayout={relayout} />;
}

function DesktopHome({ relayout }: { relayout: boolean }) {
  const { direction, reduced } = usePageTransition();
  // Arriving by a page transition (or swapped in for the phone layout) the
  // page is simply there: the slide is the entrance, so no load-in plays.
  const [arrived] = useState(() => relayout || direction !== "none");
  const { showHero, showCarousel } = useInitialAnimations(arrived);
  const { scrollProgress, scrollOpacity } = useScrollProgress();
  // The intro card fades in only when the site is first opened on this page.
  const [spawnHero] = useState(() => !arrived && !reduced);

  // On arrival the carousel and scroll hint must also not tween to the look
  // of the scroll position we land on (e.g. back at the carousel), so their
  // CSS transitions stay off until that first state has been painted.
  const [settled, setSettled] = useState(!arrived);
  useEffect(() => {
    if (settled) return;
    let second = 0;
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => setSettled(true));
    });
    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
    };
  }, [settled]);

  // Use pixel scroll (scrollOpacity) for hero offset/visibility so
  // small upward scrolls reliably reveal the hero in production builds.
  const heroOffsetY = Math.min(scrollOpacity, 300);
  const normalizedProgress = Math.min(scrollProgress, 1);
  const carouselScale = 1 + 0.2 * Math.pow(normalizedProgress, 5);
  const carouselOpacity = 0.6 + 0.4 * Math.pow(normalizedProgress, 5);
  // HeroSection fades out over the first 300px of scroll. Past that it's
  // invisible, so hide it for real (it would otherwise still catch hovers and
  // clicks over the top of the cards), and only then allow the drag hint.
  // Windows too short to scroll 300px still hide it at the bottom.
  const heroGone = scrollOpacity >= 300 || scrollProgress >= 0.99;

  return (
    <>

      {/* The page transition moves this fixed layer itself (not a wrapper)
          so the fixed hero and carousel keep the viewport as their frame. */}
      <motion.div
        className="fixed inset-0 flex items-center justify-center overflow-visible pointer-events-none"
        custom={{ direction, reduced }}
        variants={homeLayerVariants}
        initial={relayout ? false : "initial"}
        animate="enter"
        exit="exit"
      >
        <div
          // Not transition-all: visibility must flip at once, or the faded
          // hero keeps catching clicks for another second.
          // inset-0: its scale makes this the frame HeroSection's fixed
          // layer is positioned in, so it has to cover the whole window. It
          // takes no clicks itself (the card turns them back on for itself),
          // so the carousel around the card stays usable.
          className={`transition-[opacity,scale] duration-1000 ease-out z-[10] absolute inset-0 pointer-events-none ${
            // show hero if initial animation triggered OR user hasn't scrolled
            // far from the top (use pixel threshold)
            (showHero || scrollOpacity < 250) ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
          style={{
            visibility: heroGone ? 'hidden' : 'visible',
            userSelect: heroGone ? 'none' : 'auto',
          }}
        >
          <HeroSection scrollPosition={heroOffsetY} spawn={spawnHero} />
        </div>

        <div
          className="w-full z-[5] absolute"
          style={{
            // The first translate centres the carousel in the part of the
            // window you can see it in: between the bottom of the nav cover
            // (which hides the top strip) and the bottom of the window,
            // rather than in the middle of the whole window. That matters on
            // short windows, where it would otherwise lose much more at the
            // top than at the bottom.
            transform: `translateY(calc(var(--nav-cover-end) / 2)) scale(${carouselScale}) translateY(${showCarousel ? '0' : '-110vh'})`,
            opacity: showCarousel ? carouselOpacity : 0,
            transition: settled
              ? 'transform 1.5s cubic-bezier(0.22, 1, 0.36, 1), opacity 1.2s ease-out'
              : 'none',
          }}
        >
          {/* The carousel itself is kept alive between visits and only moved
              in and out of here; see CarouselKeepAlive. */}
          <CarouselSlot hintEnabled={heroGone} />
        </div>

        {/* Gone along with the hero: on a window too short to scroll 200px,
            the bottom would otherwise still show it faintly. */}
        <ScrollIndicator scrollPosition={heroGone ? 200 : scrollOpacity} instant={!settled} />
      </motion.div>

      <div className="h-[150vh]" />
    </>
  );
}

export default HomePage;
