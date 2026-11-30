// App.tsx

import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import { useState } from "react";
import { AnimatePresence, useReducedMotion } from "framer-motion";
import Navbar from "./components/Navbar";
import { CarouselKeeper } from "./components/CarouselKeepAlive";
import PageTransition, { getDirection, normalizePath } from "./components/PageTransition";
import CardPageArrows from "./components/CardPageArrows";
import EdgeShades from "./components/EdgeShades";
import HomePage from "./pages/HomePage";
import About from "./pages/About";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";

import Surge from "./pages/Surge";
import Vitu from "./pages/Vitu";
import AIResearch from "./pages/AIResearch";
import Multimania from "./pages/Multimania";
import Squingo from "./pages/Squingo";
import TechHelp from "./pages/TechHelp";
import District65 from "./pages/District65";
import Crafty from "./pages/Crafty";
import PoliceComplaints from "./pages/PoliceComplaints";
import ModelUN from "./pages/ModelUN";

import "./styles/App.css";

function App() {
  const location = useLocation();
  const reduced = !!useReducedMotion();

  // Track which page we came from. Keyed on the normalized path, so the
  // "/multimania" -> "/multimania/" redirect and re-clicking the current
  // page don't count as navigations.
  const path = normalizePath(location.pathname);
  const [nav, setNav] = useState<{ path: string; from: string | null }>({ path, from: null });
  let from = nav.from;
  if (nav.path !== path) {
    from = nav.path;
    setNav({ path, from });
  }
  const direction = getDirection(from, path);

   /*useEffect(() => {
    if (location.pathname !== "/" && location.pathname.endsWith("/")) {
      window.history.replaceState(null, "", location.pathname.slice(0, -1));
    }
  }, [location.pathname]);*/

  return (
    // w-screen: every page is laid out against the full window width, not
    // the width left over beside the scrollbar. A page's scrollbar then sits
    // over its right-hand margin instead of squeezing the page, so nothing
    // jumps sideways between Portfolio (no scrollbar) and the other pages.
    <div className="bg-grandbend w-screen min-h-screen phone:min-h-svh">
      {/* Shading along the window's top and bottom: following the carousel
          on Portfolio, straight everywhere else. */}
      <EdgeShades path={path} direction={direction} reduced={reduced} />
      <Navbar />
      {/* Hides page content where it scrolls up behind the navbar. */}
      <div className="nav-cover" aria-hidden="true" />
      {/* Holds the 3D carousel for the whole visit; Portfolio borrows it. */}
      <CarouselKeeper />
      {/* overflow-clip keeps a page that is sliding in from growing the
          document; it doesn't clip the home page's fixed layers. */}
      <div className="overflow-clip">
      <AnimatePresence mode="wait" custom={{ direction, reduced }}>
      <PageTransition key={path} path={path} from={from} direction={direction} reduced={reduced}>
      <Routes location={location}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        {/* The travel map (pages/Travel.tsx, pages/TravelCountry.tsx,
            components/WorldMap.tsx and travel/) is built but not live yet;
            until it is, /travel says Coming Soon. To turn it on, route /travel
            to Travel and /travel/:slug to TravelCountry, add Travel back to
            the navbar, and take "(Coming Soon)" off its card. */}
        <Route path="/travel" element={<Blog />} />
        <Route path="/blog" element={<Navigate to="/travel" replace />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/product-ops-at-surge" element={<Surge />} />
        <Route path="/ai-engineer-at-vitu" element={<Vitu />} />
        <Route path="/ai-research" element={<AIResearch />} />

        <Route path="/multimania" element={<Navigate to="/multimania/" replace />} />
        <Route path="/multimania/" element={<Multimania />} />

        <Route path="/squingo" element={<Navigate to="/squingo/" replace />} />
        <Route path="/squingo/" element={<Squingo />} />

        <Route path="/tech-help" element={<TechHelp />} />
        <Route path="/district-65" element={<District65 />} />
        <Route path="/crafty" element={<Crafty />} />
        <Route path="/police-complaints" element={<PoliceComplaints />} />
        <Route path="/model-un" element={<ModelUN />} />
        {/* Old links (e.g. the removed /unipsycho and /music pages) go home. */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </PageTransition>
      </AnimatePresence>
      </div>
      {/* Previous/next arrows on the pages the carousel leads to. */}
      <CardPageArrows path={path} direction={direction} reduced={reduced} />
    </div>
  );
}

export default App;
