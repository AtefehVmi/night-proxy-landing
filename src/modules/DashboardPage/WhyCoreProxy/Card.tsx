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
        "rounded-xl bg-background1 px-3 pt-3 pb-[19px] gap-[4px]",
        className
      )}
    >
      {children}
    </div>
  );
};

export default Card;
