import Image from "next/image";
import ModelCubeIcon from "../../../public/img/icons/model-cube.svg";
import Button from "../../components/Button/Button";
import WhyCoreCard from "./WhyCoreCard";
import ArchiveIcon from "../../../public/img/icons/archive.svg";
import HomeIcon from "../../../public/img/icons/home-location-alt.svg";
import MarkerTimeIcon from "../../../public/img/icons/marker-time.svg";
import MobileIcon from "../../../public/img/icons/mobile-button.svg";
import ServerIcon from "../../../public/img/icons/server-path.svg";
import HouseIcon from "../../../public/img/icons/house-chimney-blank.svg";
import SnapIcon from "../../../public/img/icons/snap.svg";
import CodeImage from "../../../public/img/codeFrame.svg";

import SurfRec1 from "../../../public/img/surf2.svg";
import SurfRec2 from "../../../public/img/surf3.svg";
import SurfRec3 from "../../../public/img/surf4.svg";
import emptyRec from "../../../public/img/surf1.svg";
import React from "react";

interface WhyCoreProxyProps {
  className?: string;
}

const WhyCoreProxy: React.FC<WhyCoreProxyProps> = ({ className }) => {
  return (
    <div className={`${className}`}>
      <div className="flex flex-col items-center justify-center gap-4 mx-[295px]">
        <p className="text-white font-montserrat font-semibold text-[32px] leading-[64px]">
          Why Choose CoreProxy?
        </p>
        <p className="font-montserrat text-bodyGray font-normal text-base leading-[32px]">
          Choose your suitable plan and start your journey
        </p>
      </div>
      <div className="grid grid-cols-[872px_424px] place-content-center gap-6 mt-[43px]">
        <div className="flex flex-col gap-6">
          <div className="flex relative gap-[52px] rounded-3xl bg-background2 border-[1px] border-[#FFFFFF1A] overflow-hidden">
            <div className="flex flex-col gap-1 whitespace-nowrap items-start pl-6 py-[120px]">
              <div className="flex flex-col">
                <div className="flex gap-2">
                  <Image src={ModelCubeIcon} alt="icon" />
                  <p className="font-montserrat font-normal text-sm leading-[28px] text-primary">
                    Easy to choose proxy
                  </p>
                </div>
                <p className="text-white font-montserrat font-semibold text-2xl leading-[48px]">
                  High variety Proxy
                </p>
              </div>
              <Button variant={"secondary"}>Buy Now</Button>
            </div>

            <div className="absolute top-[-172px] left-[263px] w-[694px] h-[694px] bg-radial-gradient z-10"></div>

            <div className="absolute grid grid-cols-3 place-content-center gap-2 w-[649px] left-[301px] top-[47px]">
              <div className="bg-background2 rounded-xl border-[1px] border-[#FFFFFF1A] col-span-1"></div>
              <WhyCoreCard
                title="Rotating Data Center"
                icon={<Image src={ArchiveIcon} alt="icon" />}
              >
                Lorem ipsum dolor sit amet,
              </WhyCoreCard>
              <div className="bg-background2 rounded-xl border-[1px] border-[#FFFFFF1A] col-span-1"></div>

              <WhyCoreCard
                title="Rotating Residential"
                icon={<Image src={HomeIcon} alt="icon" />}
              >
                Lorem ipsum dolor sit amet,
              </WhyCoreCard>

              <WhyCoreCard
                title="Unlimited Residential"
                icon={<Image src={MarkerTimeIcon} alt="icon" />}
              >
                Lorem ipsum dolor sit amet,
              </WhyCoreCard>

              <WhyCoreCard
                title="LTE Mobile"
                icon={<Image src={MobileIcon} alt="icon" />}
              >
                Lorem ipsum dolor sit amet,
              </WhyCoreCard>

              <div className="bg-background2 rounded-xl border-[1px] border-[#FFFFFF1A] col-span-1"></div>
              <WhyCoreCard
                title="Static Data Center"
                icon={<Image src={ServerIcon} alt="icon" />}
              >
                Lorem ipsum dolor sit amet,
              </WhyCoreCard>
              <div className="bg-background2 rounded-xl border-[1px] border-[#FFFFFF1A] col-span-1"></div>
            </div>
          </div>

          <div className="relative rounded-3xl flex justify-between bg-background2 border-[1px] border-[#FFFFFF1A]">
            <div className="absolute top-0 left-[375px] rounded-3xl w-[482px] h-[220px] bg-radial-gradient"></div>

            <div className="flex flex-col gap-1 pt-6 pl-6 whitespace-nowrap items-start">
              <div className="flex flex-col">
                <div className="flex gap-2">
                  <Image src={ModelCubeIcon} alt="icon" />
                  <p className="font-montserrat font-normal text-sm leading-[28px] text-primary">
                    Surf in internet
                  </p>
                </div>
                <p className="text-white font-montserrat font-semibold text-2xl leading-[48px]">
                  Safe . cheap . reliable
                </p>
              </div>
              <Button variant={"secondary"}>Go to Dashboard</Button>
            </div>

            <div className="flex flex-col py-4 pr-4 gap-3">
              <div className="flex gap-[38px]">
                <Image src={emptyRec} alt="image" />
                <Image src={SurfRec1} alt="image" />
                <Image src={SurfRec2} alt="image" />
                <Image src={emptyRec} alt="image" />
              </div>
              <div className="flex gap-[38px]">
                <Image src={SurfRec1} alt="image" />
                <Image src={SurfRec3} alt="image" />
                <Image src={emptyRec} alt="image" />
                <Image src={SurfRec3} alt="image" />
              </div>
            </div>
          </div>
        </div>

        <div className="relative flex flex-col gap-6">
          <div className="relative min-h-[204px] overflow-hidden rounded-3xl bg-background2 border-[1px] border-[#FFFFFF1A]">
            <div className="absolute top-[96px] left-0 w-[424px] h-[108px] bg-radial-gradient z-10"></div>

            <div className="flex flex-col pt-6 pl-6">
              <div className="flex gap-2">
                <Image src={HouseIcon} alt="icon" />
                <p className="font-montserrat font-normal text-sm leading-[28px] text-primary">
                  many cities
                </p>
              </div>
              <p className="text-white font-montserrat font-semibold text-2xl leading-[48px]">
                More Than 100 Countries
              </p>
            </div>

            <div className="flex flex-col items-center gap-[14px] mt-1 absolute top-[110px] left-[-25px] w-[475px]">
              <div className="flex items-center gap-3 whitespace-nowrap text-white font-montserrat font-normal text-sm leading-[28px]">
                <p>Germany</p>
                <span className="h-1 w-1 rounded-full bg-backgroundGrey text-transparent">
                  .
                </span>
                <p>Canada</p>
                <span className="h-1 w-1 rounded-full bg-backgroundGrey text-transparent">
                  .
                </span>
                <p>Spanish</p>
                <span className="h-1 w-1 rounded-full bg-backgroundGrey text-transparent">
                  .
                </span>
                <p>Italy</p>
                <span className="h-1 w-1 rounded-full bg-backgroundGrey text-transparent">
                  .
                </span>
                <p>United States</p>
                <span className="h-1 w-1 rounded-full bg-backgroundGrey text-transparent">
                  .
                </span>
                <p>Canada</p>
              </div>
              <div className="flex items-center gap-3 whitespace-nowrap text-white font-montserrat font-normal text-sm leading-[28px]">
                <p>Germany</p>
                <span className="h-1 w-1 rounded-full bg-backgroundGrey text-transparent">
                  .
                </span>
                <p>Japan</p>
                <span className="h-1 w-1 rounded-full bg-backgroundGrey text-transparent">
                  .
                </span>
                <p>England</p>
                <span className="h-1 w-1 rounded-full bg-backgroundGrey text-transparent">
                  .
                </span>
                <p>Russia</p>
                <span className="h-1 w-1 rounded-full bg-backgroundGrey text-transparent">
                  .
                </span>
                <p>South Korea</p>
                <span className="h-1 w-1 rounded-full bg-backgroundGrey text-transparent">
                  .
                </span>
                <p>Canada</p>
              </div>
            </div>
          </div>

          <div className="relative h-full w-full rounded-3xl bg-background2 border-[1px] border-[#FFFFFF1A]">
            <div className="absolute left-6 top-6 flex flex-col gap-1 items-start w-[247px]">
              <div className="flex gap-2">
                <Image src={SnapIcon} alt="icon" />
                <p className="font-montserrat font-normal text-sm leading-[28px] text-primary">
                  Easy to use proxy
                </p>
              </div>
              <p className="text-white font-montserrat font-semibold text-2xl leading-[48px]">
                Build Proxy Yourself
              </p>

              <Button variant={"secondary"}>Read the docs</Button>
            </div>

            <Image
              src={CodeImage}
              alt="code image"
              className="absolute left-[120px] bottom-0 max-w-[675px] max-h-[220px] rounded-br-3xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyCoreProxy;
