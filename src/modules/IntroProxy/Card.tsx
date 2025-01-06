import { HTMLProps } from "react";
import { cn } from "@/utils/cn";

export interface CardProps extends HTMLProps<HTMLDivElement> {
  children?: React.ReactNode;
}

const Card: React.FC<CardProps> = (props) => {
  const { children, className } = props;
  return (
    <div
      style={{
        backgroundImage: "url('/img/Bg-elements2.svg')",
        backgroundPosition: "left top",
        backgroundRepeat: "no-repeat",
      }}
      className={cn("rounded-3xl bg-backgroundMain p-5 md:p-8", className)}
    >
      {children}
    </div>
  );
};

export default Card;
