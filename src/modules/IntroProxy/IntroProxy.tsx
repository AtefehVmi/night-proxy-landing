import ProxyCard from "./ProxyCard";
import ArchiveIcon from "../../../public/img/icons/archive.svg";
import DatabaseIcon from "../../../public/img/icons/database.svg";
import HomeIcon from "../../../public/img/icons/home-location-alt.svg";
import MarkerTimeIcon from "../../../public/img/icons/marker-time.svg";
import MobileIcon from "../../../public/img/icons/mobile-button.svg";
import ServerIcon from "../../../public/img/icons/server-path.svg";
import React from "react";

interface IntroProxyProps {
  className?: string;
}
const IntroProxy: React.FC<IntroProxyProps> = ({ className }) => {
  return (
    <div className={`${className} flex flex-col gap-8 md:gap-[56px]`}>
      <div className="flex flex-col items-center justify-center gap-4 px-10 md:px-16 lg:px-[295px]">
        <p className="text-white whitespace-nowrap font-montserrat font-semibold text-sm md:text-[25px] lg:text-[32px] leading-[64px]">
          Very Well Connected With Core Proxy
        </p>
        <p className="text-bodyGray font-montserrat font-normal text-xs md:text-sm lg:text-base leading-5 md:leading-[32px] text-center">
          Utilize one of the market&apos;s most reliable and largest proxy
          services, covering 195 countries globally, as well as collect public
          data block-free with AI-based Web Unblocker.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6 relative">
        <ProxyCard title={"Static Residential"} icon={<ArchiveIcon />}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor .
        </ProxyCard>

        <ProxyCard title={"Protecting Data Center"} icon={<DatabaseIcon />}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor .
        </ProxyCard>

        <ProxyCard title={"Rotating Residential"} icon={<HomeIcon />}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor .
        </ProxyCard>

        <ProxyCard title={"Unlimited Residential"} icon={<MarkerTimeIcon />}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor .
        </ProxyCard>

        <ProxyCard title={"LTE Mobile"} icon={<MobileIcon />}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor .
        </ProxyCard>

        <ProxyCard title={"Static Data Center"} icon={<ServerIcon />}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor .
        </ProxyCard>
      </div>
    </div>
  );
};

export default IntroProxy;
