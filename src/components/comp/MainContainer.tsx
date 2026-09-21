import { ReactNode } from "react";

interface MainContainerProps {
  children: ReactNode;
  className?: string;
}

/* Único dono do inset horizontal: 1160px, 24px -> 36px (>=768px).
   Igual ao .head-container em app/head.css - manter os dois em sincronia. */
const MainContainer: React.FC<MainContainerProps> = ({
  children,
  className,
}) => {
  return (
    <div className={`max-w-[1160px] mx-auto px-6 md:px-9 ${className}`}>
      {children}
    </div>
  );
};

export default MainContainer;
