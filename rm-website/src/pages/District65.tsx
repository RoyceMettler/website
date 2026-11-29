// src/pages/District65.tsx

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

const District65: React.FC = () => {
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
            Teaching Python to 5th Graders at District 65
          </motion.h2>

          <motion.p
            custom={1}
            variants={textVariant}
            className="text-lg text-indigo-200 mb-6 italic"
          >
            January 2024 - June 2025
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
                src={heroImage("/assets/hero/teaching.jpg")}
                width={1024}
                height={683}
                className="rounded-2xl shadow-xl w-full pointer-events-none transition-opacity duration-700"
              />
            </TiltWrapper>
          </div>

          <motion.p custom={3} variants={textVariant}>
            In the winter quarter of my junior year I started teaching Python to 5th graders through <a
              href="https://www.district65.net/"
              className="text-indigo-300 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >Evanston/Skokie School District 65</a>, and it quickly became my favorite thing I did at Northwestern. The first half of the program was <a
              href="https://tunepad.com/"
              className="text-indigo-300 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >TunePad</a>, a web app built at Northwestern that lets students compose music with code. The second half was SportSense, a set of lessons where students built wearable tech for sports and health. Over two years I taught six classes and more than 150 students.
          </motion.p>

          <motion.p custom={4} variants={textVariant}>
            With TunePad I taught basic coding concepts like loops, functions, and if statements, and drew on my music background to teach music theory and composition at the same time. The hard part was making both approachable for ten-year-olds while keeping their attention, which turns out to be a whole science of its own.
          </motion.p>
        <motion.p custom={5} variants={textVariant}>
            The students had a great time making music in Python. A lot of them recreated popular songs, and some came out really well, like one student's cover of Kanye's "Runaway." Others made soundscapes of things they liked to do. One student wrote a sports piece that used the bass drum as a bouncing basketball. Another made a walk through the forest that sounded so real it gave me chills. I felt lucky to be part of their first steps in programming.
          </motion.p>
        <motion.p custom={6} variants={textVariant}>
            SportSense was just as fun, maybe more. We started with the basics of sensors. First the students acted as human "jump counters," then they experimented with the <a
              href="https://apps.apple.com/us/app/play-impossible-gameball/id1124166804"
              className="text-indigo-300 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >Play Impossible Gameball</a>, which tracks spin, airtime, and catch force. The Gameball was a hit because the feedback was instant and competitive. Kids shook it as fast as they could, raced to beat their classmates, and then looked at the data behind the race.
          </motion.p>
        <motion.p custom={7} variants={textVariant}>
            Later we moved on to wearables like the <a
              href="https://makecode.microbit.org/"
              className="text-indigo-300 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >BBC micro:bit</a>, which students programmed to log movement or count steps. Because it attached right to their bodies, it was another favorite. By the end of the unit, small groups were designing their own games and experiments with the Gameball and the micro:bit. Watching them go from "what is a sensor?" to writing code and running their own experiments was one of the best teaching experiences I've had. They were finding out they could make things that mattered to them.
          </motion.p>
        <motion.p custom={8} variants={textVariant}>
            It's a cliché, but I learned as much from teaching in District 65 as my students did. I learned how to hold a room's attention, how to explain programming to kids who had never seen it, and how to build a friendly classroom where everyone felt welcome. I also saw how much it helps to introduce programming as a creative tool instead of something intimidating. At the end of the year, one student told me he wanted to keep learning Python, and that he'd bought books about it and gotten a tutor. Being part of his start, and so many others', meant a lot to me.
          </motion.p>
        
        </motion.div>

        
      </div>
    </div>
  );
};

export default District65;