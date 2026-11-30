// src/pages/PoliceComplaints.tsx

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
            Do Police Complaints Work
          </motion.h2>

          <motion.p
            custom={1}
            variants={textVariant}
            className="text-lg text-indigo-200 mb-6 italic"
          >
            March 2022 - June 2022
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
                src={heroImage("/assets/hero/police-complaints.jpg")}
                width={3108}
                height={2496}
                className="rounded-2xl shadow-xl w-full pointer-events-none transition-opacity duration-700"
              />
            </TiltWrapper>
          </div>

          <motion.p custom={3} variants={textVariant}>
            This project asked a hard question: when police officers get complaints, do the complaints lead to consequences like salary changes or probation? I collected complaint records, officer profiles, and salary data, then used causal inference and statistical modeling to look for signs of accountability.
          </motion.p>

          <motion.p custom={4} variants={textVariant}>
            I wanted to bring data science into conversations about institutional accountability, and to find out whether existing complaint systems actually work the way they're supposed to.
          </motion.p>

          <motion.p custom={5} variants={textVariant}>
            The pipeline involved cleaning and merging messy datasets, filling in missing values, and running causal models. I documented everything in Jupyter notebooks, wrote a custom estimator module for the regression and inference routines, and drew a causal diagram to reason carefully about confounders and assumptions.
          </motion.p>

          <motion.p custom={6} variants={textVariant}>
            The hard parts were data quality, figuring out how to identify causal effects in observational data, and interpreting the results responsibly. That meant being rigorous while staying humble about what the data could show: knowing when a correlation might mislead, and being upfront about the limits.
          </motion.p>

          <motion.p custom={7} variants={textVariant}>
            The project ended with tentative findings about how complaints relate to officer outcomes. More importantly, it gave me a template for a transparent, reproducible data investigation on a social issue. Next steps could include a bigger dataset, more detailed complaint categories, or an interactive dashboard so the public can explore the data.
          </motion.p>

<motion.p custom={8} variants={textVariant}>
            Here's the <a
              href="https://github.com/RoyceMettler/Do-Police-Complaints-Work"
              className="text-indigo-300 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >repo</a>.
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
};

export default District65;