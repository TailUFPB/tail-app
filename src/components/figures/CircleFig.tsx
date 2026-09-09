import React from "react";

interface CircleFigProps {
  width?: string;
  height?: string;
}

const CircleFig: React.FC<CircleFigProps> = ({
  width = "77",
  height = "72",
}) => {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width={width}
      height={height}
      viewBox="0 0 77 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M76.1766 36C76.1766 55.5769 59.2659 71.5 38.3383 71.5C17.4107 71.5 0.5 55.5769 0.5 36C0.5 16.4231 17.4107 0.5 38.3383 0.5C59.2659 0.5 76.1766 16.4231 76.1766 36Z"
        stroke="url(#paint0_linear_92_290)"
      />
      <defs>
        <linearGradient
          id="paint0_linear_92_290"
          x1="72.9056"
          y1="-7.08197"
          x2="13.7995"
          y2="62.7186"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#20C5FE" />
          <stop
            offset="1"
            stopColor="white"
            stopOpacity="0"
          />
        </linearGradient>
      </defs>
    </svg>
  );
};

export default CircleFig;
