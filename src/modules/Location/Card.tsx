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
        "rounded-lg bg-backgroundMain p-[10px] border-[1px] border-borderColor3 w-fit h-fit",
        className
      )}
    >
      {children}
    </div>
  );
};

export default Card;
