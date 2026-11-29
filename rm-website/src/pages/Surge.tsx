// src/pages/Surge.tsx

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

const Surge: React.FC = () => {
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
            Product Operations at Surge AI
          </motion.h2>

          <motion.p
            custom={1}
            variants={textVariant}
            className="text-lg text-indigo-200 mb-6 italic"
          >
            July 2026 - Present · Remote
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
                src={heroImage("/assets/hero/surge.jpg")}
                width={1632}
                height={963}
                alt=""
                className="rounded-2xl shadow-xl w-full pointer-events-none transition-opacity duration-700"
              />
            </TiltWrapper>
          </div>

          <motion.p custom={3} variants={textVariant}>
            I joined{" "}
            <a
              href="https://www.surgehq.ai"
              className="text-indigo-300 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Surge AI
            </a>{" "}
            in July 2026 as a Product Operations Manager. Surge builds high-quality human data for frontier AI labs, including training data and evaluations. My part of it is agentic coding: I build datasets of coding tasks for AI agents, along with the LLM-agent tooling that produces them and checks their quality.
          </motion.p>

          <motion.p custom={4} variants={textVariant}>
            Most of my time goes to running an off-the-shelf dataset of SWE-bench-style coding tasks that frontier and fast-follower labs buy. The tasks come from contributors in recurring collection rounds, and I run those rounds from start to finish. I write the instructions and templates contributors work from, triage what comes back through QC, and deliver the result. I also write the contributor policies, and I analyze evaluation results to help set how hard the tasks should be and what quality bar they have to clear.
          </motion.p>

          <motion.p custom={5} variants={textVariant}>
            I also maintain the toolchain contributors use to build tasks. The biggest project there has been moving it to a containerized, open-source task format. Each release goes to a small group of reviewers as a pilot before it rolls out to everyone.
          </motion.p>

          <motion.p custom={6} variants={textVariant}>
            My favorite part of the job is that it's agents building data for agents. I use coding agents like Claude Code and Cursor every day to build the tooling that produces training and evaluation data for other coding agents. For our human-in-the-loop QC pipeline I've built a task-ideation agent, a triage workflow that runs several models with an independent reviewer model checking the results, and a checker for task leakage. I also designed how we deduplicate the whole corpus: an LLM judge compares tasks two at a time, and several human raters review blind.
          </motion.p>

          <motion.p custom={7} variants={textVariant}>
            A lot of the design work comes down to one question: where does a person need to look, and where can an agent handle it? Human attention is the scarcest resource in the pipeline, so I try to spend it where it matters most.
          </motion.p>

          <motion.p custom={8} variants={textVariant}>
            My background is in AI engineering. I studied math and computer science at Northwestern and built AI systems at Vitu before this. Surge is an operations role, but I bring an engineer's habits to it: I ship tooling in versions, write requirements docs before building, and do my own data analysis.
          </motion.p>

          <motion.p custom={9} variants={textVariant}>
            I love this job. The problems are new, the team is great, and I get to build with the same kind of tools I'm helping improve. I plan to be here for a long time.
          </motion.p>

          <motion.p custom={10} variants={textVariant}>
            <span className="font-semibold text-indigo-300">Tools I use:</span> Claude Code, Cursor, Python, Docker, Modal, Harbor, Git/GitHub, LLM-as-judge evaluation
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
};

export default Surge;
