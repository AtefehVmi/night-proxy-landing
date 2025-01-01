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
        "rounded-2xl bg-background1 px-3 pt-3 pb-[13px] border-[1px] border-borderColor10",
        className
      )}
    >
      {children}
    </div>
  );
};

export default Card;
