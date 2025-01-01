import React from "react";

interface StatisticsProps {
  className?: string;
}

const Statistics: React.FC<StatisticsProps> = ({ className }) => {
  return (
    <div
      className={`${className} bg-background1 rounded-3xl  border-[1px] border-[#FFFFFF1A]`}
    >
      <div className="px-28 py-[62px] flex gap-[90px] items-center justify-center">
        <div className="flex flex-col items-center">
          <p className="font-montserrat text-[32px] leading-[64px] text-white font-semibold">
            +6
          </p>
          <span className="font-montserrat text-lg leading-[32px] font-normal text-bodyGray">
            Proxies
          </span>
        </div>

        <span className="bg-backgroundMain text-transparent w-[1px] h-[70px]">
          |
        </span>

        <div className="flex flex-col items-center">
          <p className="font-montserrat text-[32px] leading-[64px] text-white font-semibold">
            +500
          </p>
          <span className="font-montserrat text-lg leading-[32px] font-normal text-bodyGray">
            Locations
          </span>
        </div>

        <span className="bg-backgroundMain text-transparent w-[1px] h-[70px]">
          |
        </span>

        <div className="flex flex-col items-center">
          <p className="font-montserrat text-[32px] leading-[64px] text-white font-semibold">
            +8K
          </p>
          <span className="font-montserrat text-lg leading-[32px] font-normal text-bodyGray">
            Users
          </span>
        </div>

        <span className="bg-backgroundMain text-transparent w-[1px] h-[70px]">
          |
        </span>

        <div className="flex flex-col items-center">
          <p className="font-montserrat text-[32px] leading-[64px] text-white font-semibold">
            +6M
          </p>
          <span className="font-montserrat overflow-visible text-lg leading-[32px] font-normal text-bodyGray whitespace-nowrap">
            IP Addresses
          </span>
        </div>
      </div>
    </div>
  );
};

export default Statistics;
