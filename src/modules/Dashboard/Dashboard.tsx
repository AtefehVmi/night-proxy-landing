import Image from "next/image";
import DashboardImage from "../../../public/img/Dashboard.svg";
import ResidentialImage from "../../../public/img/Residential.svg";
import React from "react";

interface DashboardProps {
  className?: string;
}

const Dashboard: React.FC<DashboardProps> = ({ className }) => {
  return (
    <div className={`${className}`}>
      <div className="flex flex-col items-center justify-center gap-4 mx-[295px]">
        <p className="text-white font-montserrat font-semibold text-[32px] leading-[64px] whitespace-nowrap">
          Intuitive Dashboard for Effortless Proxy Management
        </p>
        <p className="font-montserrat text-bodyGray font-normal text-base leading-[32px]">
          Choose your suitable plan and start your journey
        </p>
      </div>

      <div className="mt-[56px] grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div
          className="relative h-[442px] rounded-3xl bg-background2 border-[1px] border-borderColor10"
          style={{
            backgroundImage: "url('/img/card1Ellipse.svg')",
            backgroundPosition: "left top",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="absolute left-8 top-[29px] flex flex-col">
            <p className="text-white font-montserrat font-semibold text-lg leading-[36px]">
              Dashboard Core Proxy
            </p>
            <p className="text-bodyGray font-montserrat font-normal text-sm leading-[28px]">
              Proxy
            </p>
          </div>

          <div className="absolute top-[108px] right-0">
            <Image
              src={DashboardImage}
              alt="image"
              className="rounded-br-3xl"
            />
          </div>
        </div>

        <div
          className="rounded-3xl relative h-[442px] bg-background2 border-[1px] border-borderColor10"
          style={{
            backgroundImage: "url('/img/card2Ellipse.svg')",
            backgroundPosition: "left top",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="absolute top-[29px] left-8 flex flex-col">
            <p className="text-white font-montserrat font-semibold text-lg leading-[36px]">
              Single page for every Proxy
            </p>
            <p className="text-bodyGray font-montserrat font-normal text-sm leading-[28px]">
              Proxy
            </p>
          </div>

          <div className="absolute top-[108px] right-0">
            <Image
              src={ResidentialImage}
              alt="image"
              className="rounded-br-3xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
