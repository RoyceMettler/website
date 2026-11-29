// src/pages/About.tsx

import React from 'react';
import TiltWrapper from '../components/TiltWrapper';
import { motion } from "framer-motion";
import { usePageSpawn } from "../components/PageTransition";
import '../styles/App.css';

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

const About: React.FC = () => {
  const spawn = usePageSpawn();
  return (
    <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between pt-[var(--page-top)] pb-20 min-h-screen text-white overflow-x-clip">
      <div className="w-full px-12 md:px-20 lg:px-32 flex flex-col lg:flex-row items-center justify-between gap-16">
        <motion.div
          initial={spawn.initial}
          animate={spawn.animate}
          className="lg:flex-1 w-full mb-12 lg:mb-0 space-y-6 pt-16 lg:pt-0"
        > 
          <motion.h2
            custom={0}
            variants={textVariant}
            className="text-4xl font-bold text-indigo-300"
          >
            About Me
          </motion.h2>

          <motion.p
            custom={1}
            variants={textVariant}
            className="text-xl text-indigo-100"
          >
            I'm Royce Mettler. I'm a Product Operations Manager at <a
              href="https://www.surgehq.ai"
              className="text-indigo-300 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >Surge AI</a>, where I build agentic coding datasets for frontier AI labs and the LLM-agent tooling that produces and quality-checks them. I graduated from <a
              href="https://www.northwestern.edu"
              className="text-indigo-300 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >Northwestern University</a> with a double major in computer science and math and a concentration in AI.
          </motion.p>

          <motion.p
            custom={2}
            variants={textVariant}
            className="text-xl text-indigo-100"
          >
            Before Surge, I spent a year and a third as an AI engineer at <a
              href="https://www.vitu.com/"
              className="text-indigo-300 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >Vitu</a>. I built an OpenAI-powered chatbot full-stack and a neural network that predicts customer churn with 92% accuracy. At Northwestern I did research in <a
              href="https://www.linkedin.com/in/kristianhammond/"
              className="text-indigo-300 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >Professor Kristian Hammond's</a> Cognition, Creativity, and Communication lab, working on <span className="italic">Satyrn</span>, a model that reduces hallucinations in large language models by grounding their output in real data.
          </motion.p>

          <motion.p
            custom={3}
            variants={textVariant}
            className="text-xl text-indigo-100"
          >
            I also love teaching. At Northwestern I volunteered in six 5th grade classes, teaching Python and music composition with <a
              href="https://tunepad.com/"
              className="text-indigo-300 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >TunePad</a>, a tool for making music with Python. Before college I taught tech skills at my local senior center, and I tutored math and science through high school and college.
          </motion.p>

          <motion.p
            custom={4}
            variants={textVariant}
            className="text-xl text-indigo-100"
          >
            I studied abroad at <a
              href="https://www.yonsei.ac.kr/en_sc/"
              className="text-indigo-300 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >Yonsei University</a> in Seoul, South Korea, and traveled to several nearby countries while I was there. English is my first language, I speak <a
              href="https://www.cde.ca.gov/sp/ml/sealofbiliteracy.asp"
              className="text-indigo-300 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >professional-level Spanish</a>, and I speak basic Korean. In my free time I make music in Ableton Live, play piano, and make games in Unity.
          </motion.p>

          <motion.p
            custom={5}
            variants={textVariant}
            className="text-xl text-indigo-100"
          >
            Want to ask about something I've worked on, or just say hi? <a
              href="mailto:roycemettler@gmail.com"
              className="text-indigo-300 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >Email me</a>!
          </motion.p>
        </motion.div>

        <div className="lg:flex-1 flex justify-center items-center">
          {/* Stacked layout: the montage is last on the page, so leave room
              below it for its reflection (about 17% of its width). */}
          <div className="w-full max-w-2xl pb-[20%] lg:pb-0">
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
              <video
                src="/assets/montage.mp4"
                poster="/assets/montage-poster.jpg"
                width={1280}
                height={1080}
                style={{ aspectRatio: '1280 / 1080' }}
                autoPlay
                loop
                muted
                playsInline
                disablePictureInPicture
                controls={false}
                className="rounded-2xl shadow-xl w-full pointer-events-none"
              />
            </TiltWrapper>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;