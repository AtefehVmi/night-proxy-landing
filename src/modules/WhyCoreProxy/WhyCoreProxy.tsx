import Image from "next/image";
import ModelCubeIcon from "public/img/icons/model-cube.svg";
import Button from "../../components/Button/Button";
import WhyCoreCard from "./WhyCoreCard";
import ArchiveIcon from "public/img/icons/archive.svg";
import HomeIcon from "public/img/icons/home-location-alt.svg";
import MarkerTimeIcon from "public/img/icons/marker-time.svg";
import MobileIcon from "public/img/icons/mobile-button.svg";
import ServerIcon from "public/img/icons/server-path.svg";
import HouseIcon from "public/img/icons/house-chimney-blank.svg";
import SnapIcon from "public/img/icons/snap.svg";
import CodeImage from "public/img/codeFrame.svg?url";
import ShieldCheckIcon from "public/img/icons/shield-check.svg";

import SurfRec1 from "public/img/surf2.svg?url";
import SurfRec2 from "public/img/surf3.svg?url";
import SurfRec3 from "public/img/surf4.svg?url";
import emptyRec from "public/img/surf1.svg?url";
import React from "react";
import Link from "next/link";

interface WhyCoreProxyProps {
  className?: string;
}

const WhyCoreProxy: React.FC<WhyCoreProxyProps> = ({ className }) => {
  return (
    <div className={`${className}`}>
      <div className="flex flex-col items-center justify-center gap-4">
        <p className="text-white font-montserrat font-semibold text-sm md:text-[25px] lg:text-[32px] leading-5 md:leading-[64px]">
          Why Choose CoreProxy?
        </p>
        <p className="font-montserrat text-bodyGray font-normal text-xs md:text-sm lg:text-base leading-[32px]">
          Affordable, reliable, and fast proxy provider
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[calc(100%_-_310px)_310px] xl:grid-cols-[calc(100%_-_424px)_424px] place-content-center gap-3 xl:gap-6 mt-[43px]">
        <div className="flex flex-col gap-3 xl:gap-6">
          <div
            className="flex relative gap-[52px] rounded-3xl bg-background2 border-[1px] border-[#FFFFFF1A] overflow-hidden"
            style={{
              backgroundImage: "url('/img/Bg-elements3.svg')",
              backgroundPosition: "left -60px bottom",
              backgroundRepeat: "no-repeat",
            }}
          >
            <div className="flex flex-col gap-1 whitespace-nowrap items-start pl-6 py-5 md:py-[120px]">
              <div className="flex flex-col">
                <div className="flex items-center justify-start gap-2">
                  <ModelCubeIcon />
                  <p className="font-montserrat font-normal text-xs md:text-sm leading-[28px] text-primary">
                    6 Proxy Types
                  </p>
                </div>
                <p className="text-white font-montserrat font-semibold text-sm md:text-xl xl:text-2xl leading-7 md:leading-[48px]">
                  Variety of Proxies
                </p>
              </div>
              <Link href={"https://dashboard.coreproxy.io"}>
                <Button variant={"secondary"}>Buy Now</Button>
              </Link>
            </div>

            <div className="absolute hidden md:block top-[-172px] left-[263px] w-[694px] h-[694px] bg-radial-gradient z-10"></div>

            <div className="absolute hidden md:grid grid-cols-3 place-content-center gap-2 w-[649px] left-[301px] top-[47px]">
              <div className="bg-background2 rounded-xl border-[1px] border-[#FFFFFF1A] col-span-1"></div>
              <WhyCoreCard title="Rotating Datacenter" icon={<ArchiveIcon />}>
                Datacenter proxies, but rotating
              </WhyCoreCard>
              <div className="bg-background2 rounded-xl border-[1px] border-[#FFFFFF1A] col-span-1"></div>

              <WhyCoreCard title="Rotating Residential" icon={<HomeIcon />}>
                120M+ high quality IP pool
              </WhyCoreCard>

              <WhyCoreCard
                title="Unlimited Residential"
                icon={<MarkerTimeIcon />}
              >
                Use without limits
              </WhyCoreCard>

              <WhyCoreCard title="LTE Mobile" icon={<MobileIcon />}>
                Millions of real mobile IPs
              </WhyCoreCard>

              <div className="bg-background2 rounded-xl border-[1px] border-[#FFFFFF1A] col-span-1"></div>
              <WhyCoreCard title="Static Datacenter" icon={<ServerIcon />}>
                High speeds, unlimited traffic
              </WhyCoreCard>
              <div className="bg-background2 rounded-xl border-[1px] border-[#FFFFFF1A] col-span-1"></div>
            </div>
          </div>

          <div className="relative rounded-3xl flex justify-between bg-background2 border-[1px] border-[#FFFFFF1A]">
            <div className="absolute hidden md:block top-0 right-0 rounded-3xl w-[482px] h-[220px] bg-radial-gradient"></div>

            <div className="flex flex-col gap-1 pt-6 pb-6 md:pb-0 pl-6 whitespace-nowrap items-start">
              <div className="flex flex-col">
                <div className="flex items-center justify-start gap-2">
                  <ShieldCheckIcon />
                  <p className="font-montserrat font-normal text-xs md:text-sm leading-[28px] text-primary">
                    Easy Purchase
                  </p>
                </div>
                <p className="text-white whitespace-break-spaces font-montserrat font-semibold text-sm md:text-xl xl:text-2xl leading-7 md:leading-[48px]">
                  Pay With Multiple Cryptocurrencies
                </p>
              </div>
              <Link href={"https://dashboard.coreproxy.io"}>
                <Button variant={"secondary"}>Go to Dashboard</Button>
              </Link>
            </div>

            <div className="md:flex hidden flex-col py-4 pr-4 gap-3 overflow-hidden">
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

        <div className="relative grid md:grid-cols-2 lg:flex lg:flex-col gap-3 xl:gap-6">
          <div className="relative min-h-[204px] overflow-hidden rounded-3xl bg-background2 border-[1px] border-[#FFFFFF1A]">
            <div className="absolute top-[96px] left-0 w-full md:w-[424px] h-[108px] bg-radial-gradient z-10"></div>

            <div className="flex flex-col pt-6 pl-6">
              <div className="flex items-center justify-start gap-2">
                <HouseIcon />
                <p className="font-montserrat font-normal text-xs md:text-sm leading-[28px] text-primary">
                  A lot of locations
                </p>
              </div>
              <p className="text-white whitespace-break-spaces font-montserrat font-semibold text-sm md:text-xl xl:text-2xl leading-7 md:leading-[48px]">
                More Than 195 Countries
              </p>
            </div>

            <div className="flex flex-col items-center gap-[14px] mt-1 absolute top-[110px] left-[-25px] w-full md:w-[475px]">
              <div className="flex items-center gap-3 whitespace-nowrap text-white font-montserrat font-normal text-sm leading-[28px] overflow-hidden">
                <p>Germany</p>
                <span className="h-1 w-1 rounded-full bg-backgroundGrey text-transparent">
                  .
                </span>
                <p>Canada</p>
                <span className="h-1 w-1 rounded-full bg-backgroundGrey text-transparent">
                  .
                </span>
                <p>Spain</p>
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
              <div className="flex items-center gap-3 whitespace-nowrap text-white font-montserrat font-normal text-sm leading-[28px] overflow-hidden">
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

          <div
            className="relative min-h-[204px] h-full w-full rounded-3xl bg-background2 border-[1px] border-[#FFFFFF1A] overflow-hidden"
            style={{
              backgroundImage: "url('/img/Bg-elements4.svg')",
              backgroundPosition: "left -60px bottom 20px",
              backgroundRepeat: "no-repeat",
            }}
          >
            <div className="absolute left-6 top-6 flex flex-col gap-1 items-start w-[247px]">
              <div className="flex items-center justify-start gap-2">
                <SnapIcon />
                <p className="font-montserrat font-normal text-xs md:text-sm leading-[28px] text-primary">
                  Easy to Use Dashboard
                </p>
              </div>
              <p className="text-white font-montserrat font-semibold text-sm md:text-xl xl:text-2xl leading-7 md:leading-[48px]">
                Configure Proxies With Ease
              </p>

              <Button variant={"secondary"}>Read the docs</Button>
            </div>

            <Image
              src={CodeImage}
              alt="code image"
              className="absolute hidden lg:block right-0 bottom-0 max-w-[675px] max-h-[220px] rounded-br-3xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyCoreProxy;
