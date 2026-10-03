"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import WhaleNetworkGraph from "./WhaleNetworkGraph";

type FigProps = {
  className?: string;
};

// Decoupled Background Decorations memoized to prevent re-renders when graph state updates
const BackgroundDecorations = React.memo(function BackgroundDecorations() {
  return (
    <div className="absolute inset-0 -top-6 flex items-center justify-center pointer-events-none opacity-80">
      <svg
        viewBox="-60 0 640 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-[460px] h-auto drop-shadow-[0_0_24px_rgba(32,197,254,0.25)] overflow-visible"
      >
        {/* Rectangle One: Floating outlined neon frame wrapped in motion.g */}
        <motion.g
          animate={{
            y: [-12, 12, -12],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <rect
            x="0.5441"
            y="70"
            width="367.825"
            height="367.825"
            rx="11"
            transform="matrix(0.983255 -0.182236 -0.439155 0.898411 162.735 67.5672)"
            stroke="url(#paint0_linear_89_155)"
            strokeWidth="2.5"
          />
        </motion.g>

        {/* Rectangle Two: Floating filled neon shadow frame wrapped in motion.g */}
        <motion.g
          animate={{
            y: [10, -10, 10],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <rect
            opacity="0.45"
            width="369.825"
            height="369.825"
            rx="12"
            transform="matrix(0.983255 -0.182236 -0.439155 0.898411 208.31 113.578)"
            fill="url(#paint1_linear_89_155)"
            y="80"
          />
        </motion.g>

        <defs>
          <linearGradient
            id="paint0_linear_89_155"
            x1="174.38"
            y1="230.833"
            x2="-46.9857"
            y2="146.646"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#20C5FE" />
            <stop offset="1" stopColor="#20C5FE" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient
            id="paint1_linear_89_155"
            x1="244.16"
            y1="331.048"
            x2="-45.8927"
            y2="276.426"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#002431" />
            <stop offset="1" stopColor="#20C5FE" stopOpacity="0.8" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
});

const AbstractFig: React.FC<FigProps> = ({ className = "" }) => {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className={`relative flex flex-col items-center justify-center w-full max-w-[480px] ${className}`}
    >
      {/* Decorative neon rectangles floating continuously in background */}
      <BackgroundDecorations />

      {/* Floating Interactive Whale Tail Network Graph */}
      <motion.div
        className="relative z-10 w-full"
        initial={reduceMotion ? false : { opacity: 0, y: -20, scale: 0.96 }}
        animate={
          reduceMotion
            ? { opacity: 1 }
            : {
                opacity: 1,
                y: [-6, 6, -6],
                rotate: [-0.3, 0.3, -0.3],
              }
        }
        transition={
          reduceMotion
            ? { duration: 0.4 }
            : {
                opacity: { duration: 0.6 },
                y: {
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                rotate: {
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }
        }
      >
        <WhaleNetworkGraph />
      </motion.div>
    </div>
  );
};

export default AbstractFig;
