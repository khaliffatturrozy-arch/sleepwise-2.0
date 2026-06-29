"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function AmbientGlow() {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <div
        aria-hidden="true"
        className="relative flex items-center justify-center"
        style={{
          width: "clamp(180px, 40vw, 360px)",
          height: "clamp(180px, 40vw, 360px)",
        }}
      >
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(196, 168, 130, 0.25) 0%, rgba(237, 228, 216, 0.15) 40%, transparent 70%)",
          }}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative flex items-center justify-center"
      style={{
        width: "clamp(180px, 40vw, 360px)",
        height: "clamp(180px, 40vw, 360px)",
      }}
    >
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(196, 168, 130, 0.25) 0%, rgba(237, 228, 216, 0.15) 40%, transparent 70%)",
        }}
        animate={{
          scale: [1, 1.06, 1],
          opacity: [0.6, 0.9, 0.6],
        }}
        transition={{
          duration: 3,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      />
      <motion.div
        className="absolute inset-[15%] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(138, 155, 125, 0.12) 0%, transparent 60%)",
        }}
        animate={{
          scale: [1, 1.04, 1],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{
          duration: 3,
          ease: "easeInOut",
          repeat: Infinity,
          delay: 0.5,
        }}
      />
    </div>
  );
}
