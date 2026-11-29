// src/pages/Multimania.tsx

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

const Multimania: React.FC = () => {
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
            Multimania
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
                src="/multimania/game.html"
                sandbox="allow-scripts allow-same-origin allow-pointer-lock"
                width="1920"
                height="1080"
                className="block"
                title="Multimania"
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
            How to play: You need a mouse and keyboard for this game! In Multimania you play four games at once. In easy mode they appear one at a time, and in hard mode they're all there from the start. The top left game is Pong. <span className="bold">Use the left and right arrows</span> to move the paddle and keep the ball off the bottom. The top right game is Dodge. <span className="bold">Use the up and down arrows</span> to dodge the incoming spikes. The bottom left game is Flappy Bird. <span className="bold">Use the space bar</span> to flap the ball up through the pipes. The bottom right game is Capture Points. <span className="bold">Use WASD</span> to move the ball and grab the points before they expire.
          </motion.p>

          <motion.p custom={5} variants={textVariant}>
            I built this game as an assignment for <a
              href="https://www.mccormick.northwestern.edu/computer-science/academics/courses/descriptions/376.html"
              className="text-indigo-300 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >CS 376: Game Design</a> at Northwestern. It took about a day and was my first real attempt at making a game in Unity. I learned its component system and how to build gameplay with GameObjects, MonoBehaviours, and the event system. It was also my first time working with player movement, collision detection, and interactive game elements, and it was SO fun to make.
          </motion.p>

          <motion.p custom={6} variants={textVariant}>
            The scripts are all in C#, and the scene hierarchy is pretty simple. My favorite part was tuning how the game feels. In my first version of Flappy Bird, the gaps between pipes were narrower and the pipes moved much faster, so players had to give it all their attention and kept losing at Dodge and Capture Points. In another version the Pong ball's path was random, but playtesting showed that a constant horizontal speed felt much better and made the game less impossible.
          </motion.p>

          <motion.p custom={7} variants={textVariant}>
            Multimania was a blast to make, and it's a big part of why game design became a hobby of mine. Technically you "win" if you survive 60 seconds, but my high score is 130 seconds, and I bet you can beat it!
          </motion.p>

<motion.p custom={8} variants={textVariant}>
            P.S. The music toggle doesn't pick the music back up where it paused. That's a bug in the WebGL build, since it works fine in the Unity editor. I'd fix it, but spamming the toggle is too fun.
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
};

export default Multimania;