// src/pages/Crafty.tsx

import React from "react";
import TiltWrapper from "../components/TiltWrapper";
import { motion } from "framer-motion";
import { usePageSpawn } from "../components/PageTransition";
import { heroImage } from "../components/CardList";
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

const Crafty: React.FC = () => {
  const spawn = usePageSpawn();
  return (
    <div className="relative z-10 flex flex-col items-center justify-center pt-[var(--page-top)] pb-20 min-h-screen text-white overflow-hidden">
      <div className="w-full px-12 md:px-24 lg:px-40">
        <motion.div
          initial={spawn.initial}
          animate={spawn.animate}
          className="space-y-6 pt-16 lg:pt-0 text-xl text-indigo-100"
        >
          <motion.h2
            custom={0}
            variants={textVariant}
            className="text-4xl font-bold text-indigo-300 mb-6"
          >
            Crafty, the AI Agent for DIY Projects
          </motion.h2>

          <motion.p
            custom={1}
            variants={textVariant}
            className="text-lg text-indigo-200 mb-6 italic"
          >
            September 2023 - December 2023
          </motion.p>

          <div
            className="relative float-none sm:float-right sm:ml-10 mb-20 w-full sm:w-2/5 lg:w-2/5 xl:w-3/5 max-w-xl"
          >
            <TiltWrapper
              maxTilt={4}
              transitionSpeed={1000}
              hoverScaleEffect
              showReflection={true}
              reflectionHeight="20%"
              reflectionOpacity={0.4}
              reflectionBlur="blur-md"
              reflectionGap="mt-2"
            >
              <img
                src={heroImage("/assets/hero/crafty.jpg")}
                width={4096}
                height={2730}
                className="rounded-2xl shadow-xl w-full pointer-events-none transition-opacity duration-700"
              />
            </TiltWrapper>
          </div>

      <motion.p custom={3} variants={textVariant}>
            I built Crafty for <a
              href="https://www.mccormick.northwestern.edu/computer-science/academics/courses/descriptions/338-1.html"
              className="text-indigo-300 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >CS 338: Practicum in Intelligent Information Systems</a> at Northwestern. The assignment was to make something cool with the OpenAI API, which in fall 2023 was the hot new thing. I wanted a light, conversational chatbot that helps people plan and troubleshoot small DIY projects. I've always liked home improvement and woodworking, but most of the online resources I found were either too technical or too generic. I wanted something that gave advice fitted to your project and your skill level.
          </motion.p>

      <motion.p custom={4} variants={textVariant}>
            Crafty is a Flask app written in Python. It tracks context to keep a conversation together, pulls real materials from the Home Depot API, and has scraping utilities for tutorials and blueprints. The front end is a responsive chat UI with a few small touches, like animated robot icons and tilt effects, to give it some personality.
          </motion.p>

      <motion.p custom={5} variants={textVariant}>
            Building Crafty taught me how to balance flexibility against staying on topic, how to keep a conversation from drifting, and how to deal with unreliable external APIs and web scraping. It was as much a UX project as a technical one. Small design choices made a big difference in how chatty and useful it felt.
          </motion.p>

      <motion.p custom={6} variants={textVariant}>
            Crafty ended up being a fun and useful helper for makers. If I come back to it, I'd like to add more vendor APIs, richer responses like diagrams or sketches, and better language handling for more complicated projects.
          </motion.p>

      <motion.p custom={6} variants={textVariant}>
            Here's the <a
              href="https://github.com/RoyceMettler/Crafty"
              className="text-indigo-300 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >repo for Crafty</a>.
          </motion.p>
    </motion.div>
  </div>
</div>


);
};

export default Crafty;