import Image from "next/image";
import DashboardImage from "../../../public/img/Dashboard.svg?url";
import ResidentialImage from "../../../public/img/Residential.svg?url";
import React from "react";

interface DashboardProps {
  className?: string;
}

const Dashboard: React.FC<DashboardProps> = ({ className }) => {
  return (
    <div className={`${className}`}>
      <div className="flex flex-col whitespace-nowrap items-center justify-center gap-4 md:mx-[295px]">
        <p className="text-white font-montserrat font-semibold text-sm md:text-[25px] lg:text-[32px] leading-10 text-center md:leading-[64px] whitespace-break-spaces md:whitespace-nowrap">
          Easy to Use Dashboard for All Your Needs
        </p>
        <p className="font-montserrat text-bodyGray font-normal text-xs md:text-sm lg:text-base leading-[32px]">
          We cover all kinds of needs you might have
        </p>
      </div>

      <div className="mt-6 md:mt-[56px] grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div
          className="relative h-[274px] md:h-[442px] rounded-3xl bg-background2 border-[1px] border-borderColor10"
          style={{
            backgroundImage: "url('/img/card1Ellipse.svg')",
            backgroundPosition: "left top",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="absolute left-8 top-[29px] flex flex-col">
            <p className="text-white font-montserrat font-semibold text-sm md:text-lg leading-5 md:leading-[36px]">
              View All The Statistics
            </p>
            <p className="text-bodyGray font-montserrat font-normal text-xs md:text-sm leading-[28px]">
              of your account
            </p>
          </div>

          <div className="absolute bottom-0 xl:top-[108px] right-0">
            <Image
              src={DashboardImage}
              alt="image"
              quality={100}
              className="md:h-full md:w-full rounded-b-3xl xl:rounded-br-3xl"
            />
          </div>
        </div>

        <div
          className="rounded-3xl relative h-[274px] md:h-[442px] bg-background2 border-[1px] border-borderColor10"
          style={{
            backgroundImage: "url('/img/card2Ellipse.svg')",
            backgroundPosition: "left top",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="absolute top-[29px] left-8 flex flex-col">
            <p className="text-white font-montserrat font-semibold text-sm md:text-lg leading-5 md:leading-[36px]">
              Quickly Generate or Configure
            </p>
            <p className="text-bodyGray font-montserrat font-normal text-xs md:text-sm leading-[28px]">
              Your Proxies
            </p>
          </div>

          <div className="absolute bottom-0 xl:top-[108px] right-0">
            <Image
              src={ResidentialImage}
              alt="image"
              className="md:h-full md:w-full rounded-b-3xl xl:rounded-br-3xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
