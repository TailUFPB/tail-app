import { ReactNode } from "react";

interface MainContainerProps {
  children: ReactNode;
  className?: string;
}

const MainContainer: React.FC<MainContainerProps> = ({
  children,
  className,
}) => {
  return (
    <div className={`max-w-[1080px] mx-auto px-4 ${className}`}>
      {children}
    </div>
  );
};

export default MainContainer;
