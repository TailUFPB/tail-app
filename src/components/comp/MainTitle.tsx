import React from "react";

interface MainTitleProps {
  titles: string[];
}

const MainTitle: React.FC<MainTitleProps> = ({ titles }) => {
  return (
    <h1 className="mb-2 text-3xl font-bold lg:text-5xl lg:leading-[3.5rem]">
      {titles.map((line, lineIndex) => (
        <React.Fragment key={lineIndex}>
          {line.includes("João Pessoa") ? (
            <span className="hover:text-primary transition-colors duration-300">
              {line}
            </span>
          ) : (
            line.split(" ").map((word, wordIndex, wordsArray) => (
              <React.Fragment key={wordIndex}>
                <span className="hover:text-primary transition-colors duration-300">
                  {word}
                </span>
                {wordIndex < wordsArray.length - 1 && " "}
              </React.Fragment>
            ))
          )}
          {lineIndex == titles.length - 1 && (
            <span className="text-primary">.</span>
          )}
          {lineIndex < titles.length - 1 && <br />}
        </React.Fragment>
      ))}
    </h1>
  );
};

export default MainTitle;
