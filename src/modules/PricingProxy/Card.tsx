import { HTMLProps } from "react";
import { cn } from "@/utils/cn";

export interface CardProps extends HTMLProps<HTMLDivElement> {
  children?: React.ReactNode;
  isActive?: boolean;
  onClick: () => void;
}

const Card: React.FC<CardProps> = (props) => {
  const { children, className, isActive, onClick } = props;

  const activeStyle = isActive
    ? {
        backgroundImage: "url('/img/Bg-elements.svg')",
        backgroundPosition: "left bottom",
        backgroundRepeat: "no-repeat",
      }
    : {};

  return (
    <div
      className={cn(
        "rounded-3xl relative overflow-hidden",
        isActive ? "p-[1px]" : "border-[1px] border-[#FFFFFF08] p-0"
      )}
      style={
        isActive
          ? {
              background:
                "linear-gradient(to bottom right, #0052F2 6%, #FFFFFF7A 12%, rgba(255, 255, 255, 0.08) 20%)",
            }
          : {}
      }
      onClick={onClick}
    >
      <div
        style={activeStyle}
        className={cn("rounded-3xl bg-backgroundMain p-[22px]", className)}
      >
        {children}
      </div>
    </div>
  );
};

export default Card;
