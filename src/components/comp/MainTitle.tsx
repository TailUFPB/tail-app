import React from "react";

interface MainTitleProps {
  titles: string[];
}

const MainTitle: React.FC<MainTitleProps> = ({ titles }) => {
  return (
    <h1 className="type-h1">
      {titles.map((line, lineIndex) => (
        <React.Fragment key={lineIndex}>
          {line.includes("João Pessoa") ? (
            <span className="hover:text-primary transition-colors">{line}</span>
          ) : (
            line.split(" ").map((word, wordIndex, wordsArray) => (
              <React.Fragment key={wordIndex}>
                <span className="hover:text-primary transition-colors">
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
