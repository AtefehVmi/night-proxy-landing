import React from "react";
import Card from "./Card";
import ArrowRightIcon from "../../../public/img/icons/arrow-small-right.svg";
import Image from "next/image";

export interface ProxyCardsProps {
  icon?: React.ReactElement<{ className?: string }>;
  title?: string;
  children?: React.ReactNode;
}

const ProxyCard: React.FC<ProxyCardsProps> = (props) => {
  const { icon, title, children } = props;
  return (
    <Card>
      <header className="flex items-start gap-3">
        {icon && (
          <div className="flex min-h-[72px] min-w-[72px] items-center justify-center rounded-full bg-background1">
            {React.cloneElement(icon, {
              className: "h-8 w-8",
            })}
          </div>
        )}
        <div className="flex flex-col justify-center py-[8.5px]">
          <p className="text-white font-semibold font-montserrat text-base leading-[36px]">
            {title}
          </p>
          <p className="text-bodyGray text-sm leading-[28px] font-montserrat font-normal mt-[-7px]">
            Proxy
          </p>
        </div>
      </header>
      <main className="font-montserrat text-bodyGray font-normal text-sm leading-[28px]">
        {children}
      </main>
      <div className="flex gap-2 items-center cursor-pointer">
        <p className="text-white text-[13px] font-montserrat font-semibold leading-[26px]">
          Buy Now
        </p>
        <Image src={ArrowRightIcon} alt="ArrowRight icon" />
      </div>
    </Card>
  );
};

export default ProxyCard;
