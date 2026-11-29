// src/pages/TravelCountry.tsx
//
// One country's travel page, at /travel/<slug>. For now every country shows
// the same "coming soon" placeholder; give a country its own content here
// (or in its own file under src/travel/) when it's written.

import React from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { usePageSpawn } from "../components/PageTransition";
import { countryBySlug } from "../travel/countries";
import "../styles/App.css";

const textVariant = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.4,
      ease: "easeOut",
    },
  }),
};

const TravelCountry: React.FC = () => {
  const spawn = usePageSpawn();
  const { slug } = useParams();
  const country = countryBySlug(slug);
  if (!country) return <Navigate to="/travel" replace />;

  return (
    <div className="relative z-10 flex flex-col items-center justify-center pt-[var(--page-top)] pb-20 min-h-screen text-white">
      <div className="w-full px-12 md:px-20 lg:px-32">
        <motion.div
          initial={spawn.initial}
          animate={spawn.animate}
          className="space-y-6 pt-16 lg:pt-0 text-xl text-indigo-100"
        >
          <motion.h2 custom={0} variants={textVariant} className="text-4xl font-bold text-indigo-300">
            {country.name}
          </motion.h2>

          <motion.p custom={1} variants={textVariant}>
            I haven't written this one yet. Check back soon!
          </motion.p>

          <motion.p custom={2} variants={textVariant}>
            <Link to="/travel" className="text-indigo-300 hover:underline">
              Back to the map
            </Link>
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
};

export default TravelCountry;
