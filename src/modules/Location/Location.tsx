import LocationCard from "./LocationCard";
import UsaIcon from "../../../public/img/flags/united-states.svg?url";
import CanadaIcon from "../../../public/img/flags/canada.svg?url";
import GermanyIcon from "../../../public/img/flags/germany.svg?url";
import EnglandIcon from "../../../public/img/flags/england.svg?url";
import JapanIcon from "../../../public/img/flags/japan.svg?url";
import RussiaIcon from "../../../public/img/flags/russia.svg?url";
import SKoreaIcon from "../../../public/img/flags/south-korea.svg?url";
import SwedenIcon from "../../../public/img/flags/sweden.svg?url";

import Image from "next/image";
import Vector from "../../../public/img/Vector.svg?url";
import React from "react";

interface LocationProps {
  className?: string;
}
const Location: React.FC<LocationProps> = ({ className }) => {
  return (
    <div className={`${className} relative`}>
      <div className="flex flex-col items-center justify-center gap-4 lg:mx-[295px]">
        <p className="text-white font-montserrat whitespace-nowrap font-semibold text-sm md:text-[25px] lg:text-[32px] leading-5 md:leading-[64px]">
          Countries Available For Residential Proxies
        </p>
        <p className="font-montserrat text-bodyGray font-normal text-xs md:text-sm lg:text-base leading-[32px]">
          Choose your suitable plan and start your journey
        </p>
      </div>

      <div className="flex h-full items-center justify-center mt-[56px]">
        <Image src={Vector} alt="map" />
      </div>

      <div className="text-transparent hidden lg:block h-[6px] w-[6px] bg-backgroundGrey rounded-full absolute top-[227px] left-[511px]">
        .
      </div>

      <div className="text-transparent hidden lg:block h-[6px] w-[6px] bg-backgroundGrey rounded-full absolute top-[338px] left-[739px]">
        .
      </div>

      <div className="text-transparent hidden lg:block h-[6px] w-[6px] bg-backgroundGrey rounded-full absolute top-[486px] left-[396px]">
        .
      </div>

      <div className="text-transparent hidden lg:block h-[6px] w-[6px] bg-backgroundGrey rounded-full absolute top-[398px] left-[618px]">
        .
      </div>

      <div className="text-transparent hidden lg:block h-[6px] w-[6px] bg-backgroundGrey rounded-full absolute top-[442px] left-[740px] lg:left-[858px]">
        .
      </div>

      <div className="text-transparent hidden lg:block h-[6px] w-[6px] bg-backgroundGrey rounded-full absolute top-[353px] left-[750px] lg:left-[884px]">
        .
      </div>

      <div className="text-transparent hidden lg:block h-[6px] w-[6px] bg-backgroundGrey rounded-full absolute top-[516px] left-[700px] lg:left-[773px]">
        .
      </div>

      <div className="text-transparent hidden lg:block h-[6px] w-[6px] bg-backgroundGrey rounded-full absolute top-[398px] left-[353px]">
        .
      </div>

      <div className="absolute top-[100px] md:top-[207px] left-[10px] md:left-[106px] xl:left-[196px]">
        <LocationCard
          title={"United State"}
          icon={<Image src={UsaIcon} alt="flag" />}
        />
      </div>

      <div className="absolute top-[130px] md:top-[308px] left-[90px] md:left-[300px] lg:left-[575px]">
        <LocationCard
          title={"Canada"}
          icon={<Image src={CanadaIcon} alt="flag" />}
        />
      </div>

      <div className="absolute top-[120px] md:top-[154px] left-[200px] md:left-[470px] lg:left-[700px] xl:left-[927px]">
        <LocationCard
          title={"Germany"}
          icon={<Image src={GermanyIcon} alt="flag" />}
        />
      </div>

      <div className="absolute top-[180px] md:top-[313px] left-[230px] md:left-[560px] lg:left-[850px] xl:left-[1109px]">
        <LocationCard
          title={"Japan"}
          icon={<Image src={JapanIcon} alt="flag" />}
        />
      </div>

      <div className="absolute top-[200px] md:top-[446px] left-[50px] md:left-[137px]">
        <LocationCard
          title={"Sweden"}
          icon={<Image src={SwedenIcon} alt="flag" />}
        />
      </div>

      <div className="absolute top-[220px] md:top-[474px] left-[210px] md:left-[520px] lg:left-[800px] xl:left-[1013px]">
        <LocationCard
          title={"England"}
          icon={<Image src={EnglandIcon} alt="flag" />}
        />
      </div>

      <div className="absolute top-[250px] md:top-[578px] left-[190px] md:left-[500px] lg:left-[725px]">
        <LocationCard
          title={"Russia"}
          icon={<Image src={RussiaIcon} alt="flag" />}
        />
      </div>

      <div className="absolute top-[260px] md:top-[644px] left-[80px] md:left-[354px]">
        <LocationCard
          title={"South Korea"}
          icon={<Image src={SKoreaIcon} alt="flag" />}
        />
      </div>
    </div>
  );
};

export default Location;
