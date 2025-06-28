import { HTMLProps } from "react";
import { cn } from "@/utils/cn";

export interface CardProps extends HTMLProps<HTMLDivElement> {
  children?: React.ReactNode;
}

const Card: React.FC<CardProps> = (props) => {
  const { children, className } = props;
  return (
    <div
      className="rounded-[8px] p-[1px]"
      style={{
        background:
          "linear-gradient(to bottom right, #0052F2 6%, #FFFFFF7A 12%, rgba(255, 255, 255, 0.08) 20%)",
      }}
    >
      <div
        className={cn(
          "rounded-lg bg-backgroundMain p-[10px] border-[1px] border-borderColor3 w-fit h-fit",
          className
        )}
      >
        {children}
      </div>
    </div>
  );
};

export default Card;
