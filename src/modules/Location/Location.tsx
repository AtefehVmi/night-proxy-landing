import LocationCard from "./LocationCard";
import UsaIcon from "../../../public/img/flags/united-states.svg";
import CanadaIcon from "../../../public/img/flags/canada.svg";
import GermanyIcon from "../../../public/img/flags/germany.svg";
import EnglandIcon from "../../../public/img/flags/england.svg";
import JapanIcon from "../../../public/img/flags/japan.svg";
import RussiaIcon from "../../../public/img/flags/russia.svg";
import SKoreaIcon from "../../../public/img/flags/south-korea.svg";
import SwedenIcon from "../../../public/img/flags/sweden.svg";

import Image from "next/image";
import Vector from "../../../public/img/Vector.svg";
import React from "react";

interface LocationProps {
  className?: string;
}
const Location: React.FC<LocationProps> = ({ className }) => {
  return (
    <div className={`${className} relative`}>
      <div className="flex flex-col items-center justify-center gap-4 mx-[295px]">
        <p className="text-white font-montserrat font-semibold text-[32px] leading-[64px]">
          Countries Available For Residential Proxies
        </p>
        <p className="font-montserrat text-bodyGray font-normal text-base leading-[32px]">
          Choose your suitable plan and start your journey
        </p>
      </div>

      <div className="flex items-center justify-center mt-[56px]">
        <Image src={Vector} alt="map" />
      </div>

      <div className="text-transparent h-[6px] w-[6px] bg-backgroundGrey rounded-full absolute top-[227px] left-[511px]">
        .
      </div>

      <div className="text-transparent h-[6px] w-[6px] bg-backgroundGrey rounded-full absolute top-[338px] left-[739px]">
        .
      </div>

      <div className="text-transparent h-[6px] w-[6px] bg-backgroundGrey rounded-full absolute top-[486px] left-[396px]">
        .
      </div>

      <div className="text-transparent h-[6px] w-[6px] bg-backgroundGrey rounded-full absolute top-[398px] left-[618px]">
        .
      </div>

      <div className="text-transparent h-[6px] w-[6px] bg-backgroundGrey rounded-full absolute top-[442px] left-[858px]">
        .
      </div>

      <div className="text-transparent h-[6px] w-[6px] bg-backgroundGrey rounded-full absolute top-[353px] left-[884px]">
        .
      </div>

      <div className="text-transparent h-[6px] w-[6px] bg-backgroundGrey rounded-full absolute top-[516px] left-[773px]">
        .
      </div>

      <div className="text-transparent h-[6px] w-[6px] bg-backgroundGrey rounded-full absolute top-[398px] left-[353px]">
        .
      </div>

      <div className="absolute top-[207px] left-[196px]">
        <LocationCard
          title={"United State"}
          icon={<Image src={UsaIcon} alt="flag" />}
        />
      </div>

      <div className="absolute top-[308px] left-[575px]">
        <LocationCard
          title={"Canada"}
          icon={<Image src={CanadaIcon} alt="flag" />}
        />
      </div>

      <div className="absolute top-[154px] left-[927px]">
        <LocationCard
          title={"Germany"}
          icon={<Image src={GermanyIcon} alt="flag" />}
        />
      </div>

      <div className="absolute top-[313px] left-[1109px]">
        <LocationCard
          title={"Japan"}
          icon={<Image src={JapanIcon} alt="flag" />}
        />
      </div>

      <div className="absolute top-[446px] left-[137px]">
        <LocationCard
          title={"Sweden"}
          icon={<Image src={SwedenIcon} alt="flag" />}
        />
      </div>

      <div className="absolute top-[578px] left-[725px]">
        <LocationCard
          title={"Russia"}
          icon={<Image src={RussiaIcon} alt="flag" />}
        />
      </div>

      <div className="absolute top-[474px] left-[1013px]">
        <LocationCard
          title={"England"}
          icon={<Image src={EnglandIcon} alt="flag" />}
        />
      </div>

      <div className="absolute top-[644px] left-[354px]">
        <LocationCard
          title={"South Korea"}
          icon={<Image src={SKoreaIcon} alt="flag" />}
        />
      </div>
    </div>
  );
};

export default Location;
