"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

type FigProps = {
  width?: number;
  height?: number;
};

const RectangleOne: React.FC<{ hovered: boolean }> = ({ hovered }) => {
  return (
    <rect
      x="0.5441"
      y={hovered ? "120" : "60"}
      width="367.825"
      height="367.825"
      rx="11"
      transform="matrix(0.983255 -0.182236 -0.439155 0.898411 162.735 67.5672)"
      stroke="url(#paint0_linear_89_155)"
      strokeWidth="2"
      style={{
        transition: "all 0.3s ease-in-out",
      }}
    />
  );
};

const RectangleTwo: React.FC<{ hovered: boolean }> = ({ hovered }) => {
  return (
    <rect
      opacity="0.4"
      width="369.825"
      height="369.825"
      rx="12"
      transform="matrix(0.983255 -0.182236 -0.439155 0.898411 208.31 113.578)"
      fill="url(#paint1_linear_89_155)"
      y={hovered ? "40" : "100"}
      style={{
        transition: "all 0.3s ease-in-out",
      }}
    />
  );
};

const AbstractFig: React.FC<FigProps> = ({ width = 420, height = 327 }) => {
  const [hovered, setHovered] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <div
      className="relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <svg
        width={width}
        height={height}
        viewBox="0 0 572 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <RectangleOne hovered={hovered} />
        <RectangleTwo hovered={hovered} />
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
            <stop offset="1" stopColor="#20C5FE" stopOpacity="0" />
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
            <stop offset="1" stopColor="#20C5FE" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
      <motion.div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        initial={reduceMotion ? false : { opacity: 0, y: -40, scale: 0.85 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          animate={reduceMotion ? undefined : { y: hovered ? -14 : [0, -8, 0] }}
          transition={
            hovered
              ? { duration: 0.3, ease: "easeInOut" }
              : { duration: 4, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <Image
            src="/tail-network.png"
            alt="Tail"
            width={808}
            height={503}
            priority
            className="w-64 h-auto -translate-x-7 drop-shadow-[0_0_24px_rgba(32,197,254,0.35)]"
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AbstractFig;
