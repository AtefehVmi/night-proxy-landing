import React from "react";
import Card from "./Card";
import ArrowUpIcon from "../../../public/img/icons/arrow-alt-up.svg";
import Image from "next/image";
import Button from "../../components/Button/Button";

export interface PricingCardsProps {
  icon?: React.ReactElement<{ className?: string }>;
  title?: string;
  description?: string;
  isActive?: boolean;
}

const PricingCard: React.FC<PricingCardsProps> = (props) => {
  const { icon, title, description, isActive } = props;
  return (
    <Card>
      <header className="flex justify-between items-center">
        <div className="flex items-start gap-3">
          {icon && (
            <div className="flex min-h-[72px] min-w-[72px] items-center justify-center rounded-full bg-background1">
              {React.cloneElement(icon, {
                className: "h-6 w-6",
              })}
            </div>
          )}
          <div className="flex flex-col justify-center py-[8.5px]">
            <p className="text-white font-semibold font-montserrat text-base leading-[36px]">
              {title}
            </p>
            <p className="text-bodyGray text-sm leading-[28px] font-montserrat font-normal mt-[-7px]">
              {description}
            </p>
          </div>
        </div>
        {isActive && (
          <Button variant={"primarySmall"}>
            <Image src={ArrowUpIcon} alt="arrow up icon" />
          </Button>
        )}
      </header>
    </Card>
  );
};

export default PricingCard;
