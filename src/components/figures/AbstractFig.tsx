import React from "react";

type FigProps = {
  width?: number;
  height?: number;
};

const AbstractFig: React.FC<FigProps> = ({
  width = 420,
  height = 327,
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 572 446"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="0.5441"
        y="0.716176"
        width="367.825"
        height="367.825"
        rx="11"
        transform="matrix(0.983255 -0.182236 -0.439155 0.898411 162.735 67.5672)"
        stroke="url(#paint0_linear_89_155)"
        strokeWidth="2"
      />
      <rect
        opacity="0.4"
        width="369.825"
        height="369.825"
        rx="12"
        transform="matrix(0.983255 -0.182236 -0.439155 0.898411 208.31 113.578)"
        fill="url(#paint1_linear_89_155)"
      />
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
          <stop
            offset="1"
            stopColor="#20C5FE"
            stopOpacity="0"
          />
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
          <stop
            offset="1"
            stopColor="#20C5FE"
            stopOpacity="0"
          />
        </linearGradient>
      </defs>
    </svg>
  );
};

export default AbstractFig;
