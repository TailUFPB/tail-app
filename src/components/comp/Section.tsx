import { ReactNode } from "react";
import MainContainer from "./MainContainer";

interface SectionProps {
  secStyle?: string;
  contStyle?: string;
  children: ReactNode;
}

const Section: React.FC<SectionProps> = ({
  secStyle,
  contStyle,
  children,
}) => {
  return (
    <section className={secStyle}>
      <MainContainer className={contStyle}>{children}</MainContainer>
    </section>
  );
};

export default Section;
