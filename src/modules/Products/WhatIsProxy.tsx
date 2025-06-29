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
        "max-w-[1320px] mx-auto flex items-center justify-between"
      )}
    >
      <div className="w-1/2">
        <p className="text-32 font-semibold text-white font-montserrat">
          {title}
        </p>
        <p className="mt-2.5 text-bodyGray font-montserrat text-base leading-8">
          {desc}
        </p>

        <div className="mt-6 rounded-3xl py-6 px-10 bg-background1">
          <div className="flex items-center gap-[70px] justify-evenly">
            <div className="flex flex-col items-center">
              <p className="text-white font-montserrat font-semibold text-2xl">
                +{stats.country} K
              </p>
              <p className="text-base leading-8 text-bodyGray font-montserrat">
                Country
              </p>
            </div>

            <div className="bg-backgroundMain w-px h-[70px]"></div>

            <div className="flex flex-col items-center">
              <p className="text-white font-montserrat font-semibold text-2xl">
                +{stats.users} K
              </p>
              <p className="text-base leading-8 text-bodyGray font-montserrat">
                Users
              </p>
            </div>

            <div className="bg-backgroundMain w-px h-[70px]"></div>

            <div className="flex flex-col items-center">
              <p className="text-white font-montserrat font-semibold text-2xl">
                +{stats.ips}M
              </p>
              <p className="text-base leading-8 text-bodyGray font-montserrat">
                IP Addresses
              </p>
            </div>
          </div>
        </div>
      </div>

      <Image alt="" src={GlobeImage} quality={100} priority />
    </div>
  );
};
export default WhatIsProxy;
