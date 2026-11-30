// src/pages/Travel.tsx

import React from "react";
import { motion } from "framer-motion";
import { usePageSpawn } from "../components/PageTransition";
import WorldMap from "../components/WorldMap";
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

const Travel: React.FC = () => {
  const spawn = usePageSpawn();
  return (
    <div className="relative z-10 flex flex-col items-center pt-[var(--page-top)] pb-20 min-h-screen text-white overflow-x-clip">
      <div className="w-full px-12 md:px-20 lg:px-32 phone:px-4">
        <motion.div
          initial={spawn.initial}
          animate={spawn.animate}
          className="space-y-6 pt-16 lg:pt-0 text-xl text-indigo-100"
        >
          <motion.h2 custom={0} variants={textVariant} className="text-4xl font-bold text-indigo-300 phone:px-8">
            Travel Blog
          </motion.h2>

          <motion.div
            custom={1}
            variants={textVariant}
            className="rounded-3xl phone:rounded-2xl bg-black/60 p-4 md:p-8 phone:p-1.5 shadow-2xl"
          >
            <WorldMap />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Travel;
