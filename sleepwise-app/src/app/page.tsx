"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import AmbientGlow from "@/components/ambient-glow";
import LandingPillar from "@/components/landing-pillar";
import {
  IconDataPurpose,
  IconScienceTrust,
  IconPrivacy,
} from "@/components/pillar-icons";

function useVariants() {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return {
      container: {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { duration: 0.2 },
        },
        exit: {
          opacity: 0,
          transition: { duration: 0.15 },
        },
      },
      item: {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.2 } },
      },
    };
  }

  return {
    container: {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          duration: 0.5,
          ease: [0.4, 0, 0.2, 1] as const,
          staggerChildren: 0.2,
          delayChildren: 0.3,
        },
      },
      exit: {
        opacity: 0,
        scale: 0.97,
        transition: {
          duration: 0.3,
          ease: [0.4, 0, 0.2, 1] as const,
        },
      },
    },
    item: {
      hidden: { opacity: 0, y: 12 },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.5,
          ease: [0, 0, 0.2, 1] as const,
        },
      },
    },
  };
}

const pillars = [
  {
    icon: <IconDataPurpose />,
    label: "Data with purpose",
    description: "Every metric has meaning",
  },
  {
    icon: <IconScienceTrust />,
    label: "Science you can trust",
    description: "Every claim is sourced",
  },
  {
    icon: <IconPrivacy />,
    label: "Privacy by design",
    description: "Your data belongs to you",
  },
];

export default function LandingPage() {
  const { container, item } = useVariants();

  return (
    <div className="flex min-h-dvh flex-col bg-bg-base">
      <motion.main
        className="flex flex-1 flex-col items-center justify-center px-6 py-16 md:px-8 lg:px-16"
        variants={container}
        initial="hidden"
        animate="visible"
        exit="exit"
      >
        <div className="flex w-full max-w-[480px] flex-col items-center">
          <motion.div
            variants={item}
            className="flex flex-col items-center"
          >
            <span
              className="block text-center font-serif text-lg font-medium tracking-[0.08em] text-bronze-default"
              aria-label="SleepWise"
            >
              SleepWise
            </span>
          </motion.div>

          <motion.div variants={item} className="mt-12 md:mt-16">
            <AmbientGlow />
          </motion.div>

          <motion.h1
            variants={item}
            className="mx-auto mt-8 max-w-[360px] text-center font-serif text-[clamp(28px,7vw,44px)] leading-[1.15] font-medium tracking-tight text-text-primary md:mt-12 md:text-[44px]"
          >
            Your sleep, finally understood.
          </motion.h1>

          <motion.p
            variants={item}
            className="mx-auto mt-6 max-w-[360px] text-center text-base leading-relaxed text-text-secondary"
          >
            SleepWise turns your nightly data into a clear picture of your
            relationship with rest — one rooted in science, not speculation.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-6 grid w-full grid-cols-1 gap-8 sm:grid-cols-3 md:mt-8"
          >
            {pillars.map((pillar) => (
              <LandingPillar
                key={pillar.label}
                icon={pillar.icon}
                label={pillar.label}
                description={pillar.description}
              />
            ))}
          </motion.div>

          <motion.div
            variants={item}
            className="mt-8 flex w-full flex-col items-center gap-4 md:mt-12"
          >
            <Link
              href="/onboarding"
              className="flex h-12 w-full max-w-[320px] items-center justify-center rounded-lg bg-accent-default px-6 text-sm font-semibold leading-none text-text-inverse transition-colors duration-150 ease-out hover:bg-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-default"
            >
              Begin
            </Link>

            <Link
              href="/auth"
              className="text-sm leading-none text-text-secondary underline-offset-2 transition-colors duration-150 ease-out hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-default"
            >
              Already have an account? Sign in
            </Link>
          </motion.div>
        </div>
      </motion.main>
    </div>
  );
}
