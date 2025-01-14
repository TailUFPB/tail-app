import { ReactNode } from "react";
import MainContainer from "./MainContainer";

interface SectionProps {
  secStyle?: string;
  contStyle?: string;
  className?: Record<string, string>;
  children?: ReactNode;
  style?: Record<string, string>;
}

const Section: React.FC<SectionProps> = ({
  secStyle,
  contStyle,
  children,
  style,
}) => {
  return (
    <section
      className={secStyle}
      style={style}
    >
      <MainContainer className={contStyle}>{children}</MainContainer>
    </section>
  );
};

export default Section;
