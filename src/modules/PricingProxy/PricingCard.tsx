import React from "react";
import Card from "./Card";
import ArrowUpIcon from "../../../public/img/icons/arrow-alt-up.svg";
import Button from "../../components/Button/Button";

export interface PricingCardsProps {
  icon?: React.ReactElement<{ className?: string }>;
  title?: string;
  description?: string;
  isActive?: boolean;
  onClick: () => void;
}

const PricingCard: React.FC<PricingCardsProps> = (props) => {
  const { icon, title, description, isActive, onClick } = props;
  return (
    <Card
      onClick={onClick}
      isActive={isActive}
      className="overflow-hidden cursor-pointer"
    >
      <header className="flex justify-between items-center">
        <div className="relative flex items-center justify-start gap-3">
          {isActive && (
            <div className="absolute top-[-239px] left-[-200px] rounded-3xl w-[396px] h-[396px] bg-second-radial-gradient"></div>
          )}
          {icon && (
            <div className="flex min-h-10 min-w-10 md:min-h-[72px] md:min-w-[72px] items-center justify-center rounded-full bg-background1">
              {React.cloneElement(icon, {
                className: "h-4 w-4 md:h-6 md:w-6",
              })}
            </div>
          )}
          <div className="flex flex-col justify-center py-[8.5px]">
            <p className="text-white font-semibold font-montserrat text-sm md:text-base leading-7 md:leading-[36px]">
              {title}
            </p>
            <p className="text-bodyGray text-xs md:text-sm leading-5 md:leading-[28px] font-montserrat font-normal mt-[-7px]">
              {description}
            </p>
          </div>
        </div>
        {isActive && (
          <Button variant={"primarySmall"}>
            <ArrowUpIcon />
          </Button>
        )}
      </header>
    </Card>
  );
};

export default PricingCard;
