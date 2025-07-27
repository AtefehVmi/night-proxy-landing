import React from "react";
import ArrowRightIcon from "public/img/icons/angle-small-down.svg";
import HoverArrowIcon from "public/img/icons/arrow-small-right.svg";
import Link from "next/link";
import { cn } from "@/utils/cn";

export interface ProxyCardsProps {
  icon?: React.ReactElement<{ className?: string }>;
  title?: string;
  children?: React.ReactNode;
  subtitle?: string;
  price?: string;
  unit?: string;
}

const ProxyCard: React.FC<ProxyCardsProps> = (props) => {
  const { icon, title, children, price, unit } = props;
  return (
    <Link
      href={"https://dashboard.coreproxy.io"}
      className={cn(
        "group overflow-hidden relative rounded-xl p-6 bg-background1",
        "hover:shadow-cart cursor-pointer transition duration-500"
      )}
    >
      <header className="flex items-center justify-between">
        {icon && (
          <div className="flex min-h-[50px] min-w-[50px] md:min-h-16 md:min-w-16 items-center justify-center rounded-full bg-background2 border border-background400">
            {React.cloneElement(icon, {
              className: "h-4 w-4 md:h-6 md:w-6",
            })}
          </div>
        )}

        <div
          className="relative inline-block rounded-full p-[1px]"
          style={{
            background:
              "linear-gradient(72.63deg, rgba(0,82,242,0.32) 22.46%, rgba(255,255,255,0.48) 63.6%, rgba(255,255,255,0.32) 80.07%)",
          }}
        >
          <div className="bg-background1 rounded-full px-2.5 py-[5px] text-xs text-white">
            from ${price} / {unit}
          </div>
        </div>
      </header>
      <p className="text-white whitespace-nowrap font-semibold font-montserrat text-sm md:text-base md:leading-[36px] mt-6">
        {title}
      </p>
      <main className="font-montserrat text-bodyGray font-normal text-xs md:text-sm leading-5 md:leading-[28px]">
        {children}
      </main>
      <div className="relative z-10 flex gap-2 items-center cursor-pointer mt-4">
        <p className="text-white text-[11px] md:text-[13px] font-montserrat font-semibold leading-[26px]">
          Buy Now
        </p>
        <span className="relative w-5 h-5 md:w-6 md:h-6">
          <ArrowRightIcon className="absolute inset-0 transition-opacity duration-300 opacity-100 group-hover:opacity-0 top-1 left-0" />
          <HoverArrowIcon className="absolute inset-0 transition-opacity duration-300 opacity-0 group-hover:opacity-100 top-1 left-0" />
        </span>
      </div>
    </Link>
  );
};

export default ProxyCard;
