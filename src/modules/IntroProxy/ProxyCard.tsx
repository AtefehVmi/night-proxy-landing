import React from "react";
import Card from "./Card";
import ArrowRightIcon from "../../../public/img/icons/arrow-small-right.svg";
import Link from "next/link";

export interface ProxyCardsProps {
  icon?: React.ReactElement<{ className?: string }>;
  title?: string;
  children?: React.ReactNode;
  subtitle?: string;
}

const ProxyCard: React.FC<ProxyCardsProps> = (props) => {
  const { icon, subtitle, title, children } = props;
  return (
    <Card className="overflow-hidden relative">
      <header className="flex items-center gap-3">
        <div className="absolute top-[-139px] left-[-150px] rounded-3xl w-[396px] h-[396px] bg-second-radial-gradient bg-cover"></div>

        {icon && (
          <div className="flex min-h-[50px] min-w-[50px] md:min-h-[72px] md:min-w-[72px] items-center justify-center rounded-full bg-background1">
            {React.cloneElement(icon, {
              className: "h-5 w-5 md:h-8 md:w-8",
            })}
          </div>
        )}
        <div className="flex flex-col items-start justify-center py-[8.5px]">
          <p className="text-white whitespace-nowrap font-semibold font-montserrat text-sm md:text-base md:leading-[36px]">
            {title}
          </p>
          <p className="text-bodyGray text-xs md:text-sm leading-5 md:leading-[28px] font-montserrat font-normal mt-[-2px]">
            {subtitle}
          </p>
        </div>
      </header>
      <main className="font-montserrat text-bodyGray font-normal text-xs md:text-sm leading-5 md:leading-[28px]">
        {children}
      </main>
      <div className="relative z-10 flex gap-2 items-center cursor-pointer">
        <Link href={"https://dashboard.coreproxy.io"}>
          <p className="text-white text-[11px] md:text-[13px] font-montserrat font-semibold leading-[26px]">
            Buy Now
          </p>
        </Link>
        <ArrowRightIcon />
      </div>
    </Card>
  );
};

export default ProxyCard;
