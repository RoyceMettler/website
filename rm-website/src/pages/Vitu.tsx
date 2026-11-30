// src/pages/Vitu.tsx

import React from "react";
import TiltWrapper from "../components/TiltWrapper";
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

const Vitu: React.FC = () => {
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
            AI Engineering at Vitu
          </motion.h2>

          <motion.p
            custom={1}
            variants={textVariant}
            className="text-lg text-indigo-200 mb-6 italic"
          >
            June 2023 - September 2024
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
              <video
                src="/assets/VituMontage.mp4"
                poster="/assets/VituMontage-poster.jpg"
                width={1280}
                height={1080}
                style={{ aspectRatio: '1280 / 1080' }}
                autoPlay
                loop
                muted
                playsInline
                disablePictureInPicture
                controls={false}
                className="rounded-2xl shadow-xl w-full pointer-events-none transition-opacity duration-700"
              />
            </TiltWrapper>
          </div>

          <motion.p custom={3} variants={textVariant}>
            I joined <a
              href="https://www.vitu.com/"
              className="text-indigo-300 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >Vitu</a> in summer 2023 as a software engineering intern. They wanted to try replacing their forms engine with a chatbot. (The forms engine is software that tells you which forms you need when you buy a car in one state and register it in another.) The internship turned into an AI project almost right away. I led development of a bot I called VituFormBot, which today I'd call an agent.
          </motion.p>

          <motion.p custom={4} variants={textVariant}>
            It was my first time programming with a large language model, and I built the whole thing, front to back. I learned fast that loading all of the forms logic into the model's context window wasn't going to work. The context window was only 4k tokens back then, and the model often hallucinated forms that didn't apply. Then OpenAI released function calling, which let GPT-4 answer with a JSON object that could be sent as an API request. The forms engine was standalone software with no API, so I built one on top of its cURL output and connected the bot to it.
          </motion.p>

          <motion.p custom={5} variants={textVariant}>
            I didn't know frontend yet, so I put together a basic web app that used jQuery and AJAX to pass messages to and from a Python server. Vitu then gave me a team of testers who, bless them, spent hours asking the bot every question they could think of to check its answers. They often sat with me while I changed the code or the prompts live, which taught me a lot about working closely with a team and communicating clearly.
          </motion.p>

          <motion.p custom={6} variants={textVariant}>
            At the end of the internship I demoed the bot to the C-suite and board members. They offered me a part-time role on the spot so I could keep working on the bot during my junior year at Northwestern. During that time I containerized it with Docker and deployed it on Kubernetes, a big step up from running it on a single Python server. Doing this alongside school also taught me how to work well remotely.
          </motion.p>

          <motion.p custom={7} variants={textVariant}>
            Eventually I handed the bot to another intern, because the executives had a new problem for me: customer churn was unusually high, and they wanted to know if AI could explain it. I was excited. I'd done plenty of small machine learning projects at Northwestern but had never built one at production scale.
          </motion.p>

          <motion.p custom={8} variants={textVariant}>
            I got access to a large, messy set of internal data related to churn and decided to train a neural network that predicts whether a given customer will churn. The data needed a lot of preprocessing first: one-hot encoding, feature scaling, and feature engineering, such as how long each customer spent in each lifecycle stage. After that, the problem was that there wasn't enough of it, so I augmented it with SMOTE and custom noise injection. That worked well, and it's a technique I'd happily use again.
          </motion.p>

          <motion.p custom={9} variants={textVariant}>
            I wrote the network in PyTorch with binary cross-entropy loss and the Adam optimizer, and it reached 92% accuracy. Knowing who would churn wasn't enough, though. I wanted to know why. I used SHAP, a method for explaining a model's predictions, to make heatmaps showing which features pushed each customer toward churning or staying. Aggregating the SHAP values across all customers showed which features drove churn overall, which gave leadership concrete ways to improve Vitu's customer pipeline.
          </motion.p>

          <motion.p custom={10} variants={textVariant}>
            The people mattered as much as the technical work. I worked with testers, managers, and executives in a constant feedback loop, and I learned that clear communication mattered more than code quality. Whether I was sitting next to testers or explaining the churn model to non-technical stakeholders, I ended up as a bridge between engineering and the business.
          </motion.p>

          <motion.p custom={11} variants={textVariant}>
            I left Vitu because I was going to study abroad in South Korea, and business rules meant I couldn't keep working for them from overseas. I'm grateful for how much they let me grow as an engineer and a collaborator, and a lot of what I learned there carries straight into my work at Surge.
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
};

export default Vitu;
