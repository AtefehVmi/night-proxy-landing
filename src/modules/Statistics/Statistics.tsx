import React from "react";

interface StatisticsProps {
  className?: string;
}

const Statistics: React.FC<StatisticsProps> = ({ className }) => {
  return (
    <div
      className={`${className} bg-background1 rounded-2xl md:rounded-3xl  border-[1px] border-[#FFFFFF1A]`}
    >
      <div className="px-9 py-3 md:py-[30px] lg:px-28 lg:py-[62px] flex gap-3 md:gap-10 lg:gap-[90px] items-center justify-center">
        <div className="flex flex-col items-center">
          <p className="font-montserrat text-sm md:text-[32px] leading-6 md:leading-[64px] text-white font-semibold">
            +6
          </p>
          <span className="font-montserrat text-xs md:text-lg leading-[32px] font-normal text-bodyGray">
            Proxies
          </span>
        </div>

        <span className="bg-backgroundMain text-transparent w-[1px] h-10 md:h-[70px]">
          |
        </span>

        <div className="flex flex-col items-center">
          <p className="font-montserrat text-sm md:text-[32px] leading-6 md:leading-[64px] text-white font-semibold">
            +500
          </p>
          <span className="font-montserrat text-xs md:text-lg leading-[32px] font-normal text-bodyGray">
            Locations
          </span>
        </div>

        <span className="bg-backgroundMain text-transparent w-[1px] h-10 md:h-[70px]">
          |
        </span>

        <div className="flex flex-col items-center">
          <p className="font-montserrat text-sm md:text-[32px] leading-6 md:leading-[64px] text-white font-semibold">
            +8K
          </p>
          <span className="font-montserrat text-xs md:text-lg leading-[32px] font-normal text-bodyGray">
            Users
          </span>
        </div>

        <span className="bg-backgroundMain text-transparent w-[1px] h-10 md:h-[70px]">
          |
        </span>

        <div className="flex flex-col items-center">
          <p className="font-montserrat text-sm md:text-[32px] leading-6 md:leading-[64px] text-white font-semibold">
            +6M
          </p>
          <span className="font-montserrat overflow-visible text-xs md:text-lg leading-[32px] font-normal text-bodyGray whitespace-nowrap">
            IP Addresses
          </span>
        </div>
      </div>
    </div>
  );
};

export default Statistics;
