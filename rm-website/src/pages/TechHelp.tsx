// src/pages/TechHelp.tsx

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

const TechHelp: React.FC = () => {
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
            Tech Help at the Calabasas Senior Center
          </motion.h2>

          <motion.p
            custom={1}
            variants={textVariant}
            className="text-lg text-indigo-200 mb-6 italic"
          >
            September 2018 - March 2020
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
                src={heroImage("/assets/hero/seniorcenter.jpg")}
                width={1536}
                height={853}
                className="rounded-2xl shadow-xl w-full pointer-events-none transition-opacity duration-700"
              />
            </TiltWrapper>
          </div>

          <motion.p custom={3} variants={textVariant}>
            In fall 2018 I started volunteering every Monday and Wednesday at the <a
              href="https://www.cityofcalabasas.com/government/community-services-parks-recreation/senior-center"
              className="text-indigo-300 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >Calabasas Senior Center</a>. The job started as "helping seniors with their phones" and quickly became the most fun and memorable thing I did in high school. I <span className="italic">loved</span> it. It taught me how to break tech down into simple steps for people who had never seen it before.
          </motion.p>

          <motion.p custom={4} variants={textVariant}>
            Most of my time was spent one-on-one with seniors, working through whatever problem they had with their technology. Usually that meant setting up an email account or downloading an app, but sometimes it got intense. One man, a realtor, couldn't figure out why nobody was seeing his property listings. It turned out he had never actually posted them. Working that out in specialized realtor software I'd never seen was a real challenge, but we got it done, and his listings started getting attention. What surprised me most was how much patience and empathy the job took. He came in upset and frustrated, but once we fixed it his whole mood changed. He was very grateful and even gave me a hug.
          </motion.p>

          <motion.p custom={5} variants={textVariant}>
            Seniors often stayed to chat after my shift. Their stories about how foreign the iPhone felt to them really stuck with me. Every new person taught me something about how to connect with and help the next one. As my tech skills improved, the job became more about easing stress, taking their frustration seriously, and making them feel supported. I loved the moment their eyes lit up when it finally clicked.
          </motion.p>

          <motion.p custom={6} variants={textVariant}>
            Outside of tech help, I worked the front desk: checking in visitors, answering phones, and sometimes running errands. That's how I got to know the staff and the community, and how I saw how much work goes into making a senior center feel warm and welcoming.
          </motion.p>

          <motion.p custom={7} variants={textVariant}>
            Being a tech helper made me a more patient and compassionate person. It taught me to communicate clearly, stay calm, and build trust with people who are skeptical or overwhelmed at first. I used those lessons at Vitu and still use them at Surge. It also gave me a real appreciation for how technology can bring people closer together, and for the patience it takes to help someone across that gap.
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
};

export default TechHelp;