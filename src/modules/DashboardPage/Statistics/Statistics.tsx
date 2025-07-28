import React from "react";
import EllipseImage from "public/img/circle.svg";
import ProductImage from "public/img/icons/product-stats.svg";
import LocationImage from "public/img/icons/location-stats.svg";
import TeamImage from "public/img/icons/team-stats.svg";
import GlobeImage from "public/img/icons/globe-stats.svg";
import { cn } from "@/utils/cn";

interface StatisticsProps {
  className?: string;
}

const Statistics: React.FC<StatisticsProps> = ({ className }) => {
  return (
    <div className={cn("relative z-0", className)}>
      <div className="absolute left-1/2 top-1/2 -z-10 transform -translate-x-1/2 -translate-y-[384px] h-[400px] overflow-hidden">
        <div className="animate-spin-reverse">
          <EllipseImage className="w-[800px] h-auto" />
        </div>
      </div>

      <div
        className={`${className} bg-background2 rounded-2xl md:rounded-3xl border-[1px] border-[#FFFFFF1A]`}
      >
        <div className="py-3 md:py-[30px] lg:py-[62px] flex gap-3 md:gap-10 lg:gap-[90px] items-center justify-center">
          <div className="flex flex-col items-center relative">
            <ProductImage className="absolute bottom-8 left-1 z-10" />
            <p className="z-20 font-montserrat text-sm md:text-[32px] leading-6 md:leading-[64px] text-white font-semibold">
              6
            </p>
            <span className="z-20 font-montserrat text-xs md:text-lg leading-[32px] font-normal text-bodyGray">
              Products
            </span>
          </div>

          <span className="bg-backgroundMain text-transparent w-[1px] h-10 md:h-[70px]">
            |
          </span>

          <div className="flex flex-col items-center relative">
            <LocationImage className="absolute bottom-8 left-1 z-10" />

            <p className="z-20 font-montserrat text-sm md:text-[32px] leading-6 md:leading-[64px] text-white font-semibold">
              +500
            </p>
            <span className="z-20 font-montserrat text-xs md:text-lg leading-[32px] font-normal text-bodyGray">
              Locations
            </span>
          </div>
          <p className="z-20 font-montserrat text-sm md:text-[32px] leading-6 md:leading-[64px] text-white font-semibold">
            +195
          </p>
          <span className="z-20 font-montserrat text-xs md:text-lg leading-[32px] font-normal text-bodyGray">
            Locations
          </span>
        </div>

          <span className="bg-backgroundMain text-transparent w-[1px] h-10 md:h-[70px]">
            |
          </span>

          <div className="flex flex-col items-center relative">
            <TeamImage className="absolute bottom-8 left-1 z-10" />

            <p className="z-20 font-montserrat text-sm md:text-[32px] leading-6 md:leading-[64px] text-white font-semibold">
              +8K
            </p>
            <span className="z-20 font-montserrat text-xs md:text-lg leading-[32px] font-normal text-bodyGray">
              Users
            </span>
          </div>

          <span className="bg-backgroundMain text-transparent w-[1px] h-10 md:h-[70px]">
            |
          </span>

          <div className="flex flex-col items-center relative">
            <GlobeImage className="absolute bottom-8 left-6 z-10" />

            <p className="z-20 font-montserrat text-sm md:text-[32px] leading-6 md:leading-[64px] text-white font-semibold">
              +120M
            </p>
            <span className="z-20 font-montserrat overflow-visible text-xs md:text-lg leading-[32px] font-normal text-bodyGray whitespace-nowrap">
              IP Addresses
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistics;
