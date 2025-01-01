import { HTMLProps } from "react";
import { cn } from "@/utils/cn";

export interface CardProps extends HTMLProps<HTMLDivElement> {
  children?: React.ReactNode;
}

const Card: React.FC<CardProps> = (props) => {
  const { children, className } = props;
  return (
    <div
      className={cn(
        "rounded-3xl bg-backgroundMain p-[22px] border-[1px] border-[#FFFFFF08]",
        className
      )}
    >
      {children}
    </div>
  );
};

export default Card;
