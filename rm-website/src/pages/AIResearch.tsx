// src/pages/AIResearch.tsx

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

const AIResearch: React.FC = () => {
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
            AI Research in the C3 Lab
          </motion.h2>

          <motion.p
            custom={1}
            variants={textVariant}
            className="text-lg text-indigo-200 mb-6 italic"
          >
            September 2023 - June 2024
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
                src={heroImage("/assets/hero/mudd.jpg")}
                width={1800}
                height={1200}
                className="rounded-2xl shadow-xl w-full pointer-events-none transition-opacity duration-700"
              />
            </TiltWrapper>
          </div>

          <motion.p custom={3} variants={textVariant}>
            I met <a
              href="https://www.linkedin.com/in/kristianhammond/"
              className="text-indigo-300 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >Professor Kristian Hammond</a> when I took <a
              href="https://www.mccormick.northwestern.edu/computer-science/academics/courses/descriptions/338-1.html"
              className="text-indigo-300 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >CS 338: Practicum in Intelligent Information Systems</a> at Northwestern. The assignment was simple: make something cool with an LLM. Prof. Hammond's teaching stuck with me, both for its technical depth and for how he thought about AI, as a powerful tool that has to be used responsibly. During the class he invited me to join his research group, the <a
              href="https://c3lab.northwestern.edu/"
              className="text-indigo-300 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >Cognition, Creativity, and Communication (C3) Lab</a>.
          </motion.p>

          <motion.p custom={4} variants={textVariant}>
            At the C3 Lab I worked on Satyrn, a system built at Northwestern that uses large language models to write reports about specific entities in large datasets. The goal was output that is grounded and verifiable, instead of the hallucinations so many LLMs are prone to. I worked on making Satyrn's reports clearer, easier to read, and more consistent. I also added new kinds of reports: time-series analysis, comparing an entity to a benchmark, and ranking the top entities in a dataset.
          </motion.p>

          <motion.p custom={5} variants={textVariant}>
            I also brought the IMDb dataset into Satyrn through the IMDb API, so it could analyze actors, directors, and films the same way it handled higher-stakes data like finance or healthcare. That taught me a lot about scaling data ingestion, and about structuring LLM interactions so they can take on a new domain without becoming less reliable.
          </motion.p>

          <motion.p custom={6} variants={textVariant}>
            The lab met twice a week to talk about new developments in AI. I loved these sessions (my favorite was the week OpenAI released Sora). We spent a lot of time on the ethics of generative AI, its effect on society, and how to deploy it responsibly. Beyond the technical problems, they made me think harder about what it takes to build AI systems that people can trust.
          </motion.p>

          <motion.p custom={7} variants={textVariant}>
            Just as important was working closely with the graduate researchers and with Professor Hammond himself. He became a mentor I went to for advice on research, careers, and life at Northwestern. Working with him and grad students like Marko Sterbentz and Cameron Barrie changed how I approach AI, and I'm very grateful for it.
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
};

export default AIResearch;