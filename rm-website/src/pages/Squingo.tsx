// src/pages/Squingo.tsx

import React from "react";
import { motion } from "framer-motion";
import { usePageSpawn } from "../components/PageTransition";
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

const Squingo: React.FC = () => {
  const spawn = usePageSpawn();
  return (
    <div className="relative z-10 pt-[var(--page-top)] pb-20 min-h-screen text-white overflow-hidden">
      <div className="w-full px-12 md:px-20 lg:px-32">
        <motion.div
          initial={spawn.initial}
          animate={spawn.animate}
          className="space-y-6 pt-16 lg:pt-0 text-xl text-indigo-100"
        >
          <motion.h2
            custom={0}
            variants={textVariant}
            className="text-4xl font-bold text-indigo-300 mb-0 phone:mb-6"
          >
            Squingo
          </motion.h2>

          <motion.p
            custom={1}
            variants={textVariant}
            className="text-lg text-indigo-200 mb-2 phone:mb-6 italic"
          >
            November 2023
          </motion.p>

          <div
            className="relative mb-20 w-full max-w-6xl mx-auto"
          >
            <div 
              className="rounded-2xl shadow-xl overflow-hidden bg-gray-900"
              style={{ 
                width: "1200px", 
                height: "648px",
                maxWidth: "100%",
                margin: "0 auto"
              }}
            >
              <iframe
                src="/squingo/game.html"
                sandbox="allow-scripts allow-same-origin allow-pointer-lock"
                width="1920"
                height="1080"
                className="block"
                title="Squingo"
                style={{ 
                  width: "1920px",
                  height: "1080px",
                  border: "none",
                  transform: "scale(0.6)", 
                  transformOrigin: "top left"
                }}
                scrolling="no"
              />
            </div>
          </div>

          <motion.p custom={3} variants={textVariant} className="text-3xl font-semibold leading-relaxed">
Note: If the game is very laggy, try switching to Firefox.</motion.p>

          <motion.p custom={4} variants={textVariant} className="text-3xl font-semibold leading-relaxed">
            How to play: You'll need a keyboard for this game! Your goal is to reach the top. The only move is jumping, so you have to time your inputs carefully and climb as high as you can. Progress is supposed to save between sessions, but that broke a bit in the web version (it sort of works).
          </motion.p>

          <motion.p custom={5} variants={textVariant}>
            I built this game as my final project for <a
              href="https://www.mccormick.northwestern.edu/computer-science/academics/courses/descriptions/376.html"
              className="text-indigo-300 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >CS 376: Game Design</a> at Northwestern, and it took about two days. By then I was comfortable with Unity's component system, GameObjects, MonoBehaviours, and event-driven mechanics, so I could spend more time on polish and how it plays.
          </motion.p>

          <motion.p custom={6} variants={textVariant}>
            The game is a clone of Jump King, a popular "Foddian" game. Foddian means the whole game is one level with no checkpoints. It's easy to explain and hard to do, since one mistake can drop you through several levels. I also added save data between sessions, so if you fall and quit, the game remembers where you landed and you can't cheat your way back up.
          </motion.p>

          <motion.p custom={7} variants={textVariant}>
            Designing it was all about tuning difficulty and game feel. The jumps had to feel responsive, and the level had to balance frustration with fun. It was a great way to finish the course and one of my favorite projects to build.
          </motion.p>

        </motion.div>
      </div>
    </div>
  );
};

export default Squingo;