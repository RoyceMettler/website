// src/pages/ModelUN.tsx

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

const ModelUN: React.FC = () => {
  const spawn = usePageSpawn();
  return (
    <div className="relative z-10 flex flex-col items-center justify-center pt-[var(--page-top)] pb-20 min-h-screen text-white overflow-hidden">
      <div className="w-full px-12 md:px-20 lg:px-32">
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
            Model UN
          </motion.h2>

          <motion.p
            custom={1}
            variants={textVariant}
            className="text-lg text-indigo-200 mb-6 italic"
          >
            September 2017 - June 2024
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
                src={heroImage("/assets/hero/mun.jpg")}
                width={5065}
                height={3377}
                className="rounded-2xl shadow-xl w-full pointer-events-none transition-opacity duration-700"
              />
            </TiltWrapper>
          </div>

          <motion.p custom={3} variants={textVariant}>
            I got into Model United Nations in high school, when I signed up as a delegate without really knowing what I was getting into. I quickly found that I did best in crisis committees, the smaller, more improvised side of MUN, where events play out in real time and delegates have to react as the situation changes. I loved thinking on my feet, forming alliances on the fly, and mixing historical knowledge with creative strategy. General Assembly sessions mostly meant long debates and formal resolutions. Crisis felt alive and a little theatrical, and it was where I tested my instincts as a leader and a teammate.
          </motion.p>

          <motion.p custom={4} variants={textVariant}>
            Over the years I competed at a number of conferences, including Gaucho MUN, Stanford MUN, and Geo MUN, against students from all over the country. They pushed me to look at problems from more than one angle. Winning awards felt good, but what stayed with me was how much I learned from other delegates: watching them come up with new solutions, adapt under pressure, and sometimes flip an entire committee with one bold move.
          </motion.p>

          <motion.p custom={5} variants={textVariant}>
            In college my role changed. Instead of competing, I helped host a conference. At Northwestern's Model UN I worked as a crisis staffer, then a vice chair, and eventually a chair. As a delegate, success had meant my own performance. On the host side, it meant setting things up so other delegates could do well. I learned to keep a committee on track while leaving room for creativity and a bit of chaos.
          </motion.p>

          <motion.p custom={6} variants={textVariant}>
            As chair I designed and ran crisis committees. They were small and unusual on purpose, ranging from Facebook's board of directors to Caesar crossing the Rubicon to, most recently, the Theranos board. Each one took research and preparation, plus the ability to improvise when delegates took the story somewhere I didn't expect. It was part writing, part directing, and part live problem-solving.
          </motion.p>

          <motion.p custom={7} variants={textVariant}>
            More than any award or résumé line, Model UN gave me a deeper appreciation for global politics, institutions, and the people who run them. I saw how decisions at every level, from corporate boardrooms to turning points in history, come down to power, personality, and persuasion. It also made me curious about the world in a way that fed my love of travel. Researching countries, leaders, and history made seeing those places in person even better.
          </motion.p>

<motion.p custom={8} variants={textVariant}>
            Model UN taught me to think on my feet, manage groups with competing interests, and stay calm when things get unpredictable. It also taught me that politics, real or simulated, is always about people, and that understanding what they want is the first step to solving anything.
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
};

export default ModelUN;