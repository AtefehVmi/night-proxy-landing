import { cn } from "@/utils/cn";
import Image from "next/image";
import React from "react";
import GlobeImage from "public/img/products/globe.png";

type Props = {
  className?: string;
  title: string;
  desc: string;
  stats: { country: number; users: number; ips: number };
};

const WhatIsProxy: React.FC<Props> = ({ className, title, desc, stats }) => {
  return (
    <div
      className={cn(
        className,
        "max-w-[1320px] mx-auto flex flex-col lg:flex-row items-center justify-between px-6 lg:px-0"
      )}
    >
      <div className="w-full lg:w-1/2">
        <p className="text-sm md:text-32 font-semibold text-white font-montserrat">
          {title}
        </p>
        <p className="mt-2.5 text-bodyGray font-montserrat text-xs md:text-base md:leading-8">
          {desc}
        </p>

        <div className="mt-6 rounded-3xl py-6 px-10 bg-background1">
          <div className="flex items-center md:gap-[70px] justify-between md:justify-evenly">
            <div className="flex flex-col items-center">
              <p className="text-white font-montserrat font-semibold text-sm md:text-2xl whitespace-nowrap">
                +{stats.country} K
              </p>
              <p className="text-xs leading-8 text-bodyGray font-montserrat">
                Country
              </p>
            </div>

            <div className="bg-backgroundMain w-px h-[70px]"></div>

            <div className="flex flex-col items-center">
              <p className="text-white font-montserrat font-semibold text-sm md:text-2xl whitespace-nowrap">
                +{stats.users} K
              </p>
              <p className="text-xs leading-8 text-bodyGray font-montserrat">
                Users
              </p>
            </div>

            <div className="bg-backgroundMain w-px h-[70px]"></div>

            <div className="flex flex-col items-center">
              <p className="text-white font-montserrat font-semibold text-sm md:text-2xl whitespace-nowrap">
                +{stats.ips}M
              </p>
              <p className="text-xs leading-8 text-bodyGray font-montserrat whitespace-nowrap">
                IP Addresses
              </p>
            </div>
          </div>
        </div>
      </div>

      <Image
        alt=""
        src={GlobeImage}
        quality={100}
        priority
        className="mt-5 md:mt-0"
      />
    </div>
  );
};
export default WhatIsProxy;
