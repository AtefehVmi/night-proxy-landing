import Image from "next/image";
import DatabaseIcon from "../../../public/img/icons/database.svg";
import HomeIcon from "../../../public/img/icons/home-location-alt.svg";
import MobileIcon from "../../../public/img/icons/mobile-button.svg";
import ArchiveIcon from "../../../public/img/icons/archive.svg";
import MarkerTimeIcon from "../../../public/img/icons/marker-time.svg";
import CheckIcon from "../../../public/img/icons/check.svg";
import Slider from "../../../public/img/slider.svg";

import PricingCard from "./PricingCard";
import Button from "../../components/Button/Button";

interface PricingProxyProps {
  className?: string;
}

const PricingProxy: React.FC<PricingProxyProps> = ({ className }) => {
  return (
    <div className={`${className} flex flex-col gap-[56px]`}>
      <div className="flex flex-col items-center justify-center gap-4 mx-[295px]">
        <p className="text-white font-montserrat font-semibold text-[32px] leading-[64px]">
          Pricing Packages
        </p>
        <p className="text-bodyGray font-montserrat font-normal text-base leading-[32px] text-center">
          Choose your suitable plan and start your journey
        </p>
      </div>

      <div className="flex gap-[33px] items-center justify-center bg-background1 py-4 px-6 border-[1px] border-[#FFFFFF08] rounded-2xl mx-[351.5px]">
        <div className="flex gap-2 py-[10px] px-6 cursor-pointer">
          <Image
            src={HomeIcon}
            height={18}
            width={18}
            alt="icon"
            className="fill-textGray"
          />
          <p className="font-montserrat font-semibold text-base leading-[32px] text-textGray">
            Residential
          </p>
        </div>

        <div className="flex gap-2 py-[10px] px-6 cursor-pointer">
          <Image
            src={DatabaseIcon}
            height={18}
            width={18}
            alt="icon"
            className="fill-textGray"
          />
          <p className="font-montserrat whitespace-nowrap font-semibold text-base leading-[32px] text-textGray">
            Data Center
          </p>
        </div>

        <div className="flex gap-2 py-[10px] px-6 cursor-pointer">
          <Image
            src={MobileIcon}
            height={18}
            width={18}
            alt="icon"
            className="fill-textGray"
          />
          <p className="font-montserrat font-semibold text-base leading-[32px] text-textGray whitespace-nowrap">
            LTE Mobile
          </p>
        </div>
      </div>

      <div className="grid grid-cols-[424px_872px] place-content-center gap-6">
        <div className="flex flex-col gap-3">
          <PricingCard
            title="Rotating Residential"
            description="GB"
            isActive={true}
            icon={<Image src={HomeIcon} alt="icon" />}
          />

          <PricingCard
            title="Unlimited Residential"
            description="Plan"
            icon={<Image src={MarkerTimeIcon} alt="icon" />}
          />

          <PricingCard
            title="Static Residential"
            description="Plan"
            icon={<Image src={ArchiveIcon} alt="icon" />}
          />
        </div>

        <div className="grid grid-cols-[535px_337px] rounded-3xl bg-background2 border-[1px] border-[#FFFFFF1A]">
          <div className="flex flex-col gap-4 py-8 px-8">
            <Image src={Slider} alt="slider" />

            <div className="rounded-xl bg-background1 p-3 flex items-center justify-between">
              <div className="flex items-center gap-1">
                <p className="font-montserrat text-xs leading-[24px] font-normal text-bodyGray">
                  Price 1GB :
                </p>
                <p className="text-white font-montserrat font-semibold text-sm leading-[28px]">
                  $9.87
                </p>
              </div>

              <div className="flex items-center gap-1">
                <p className="font-montserrat text-xs leading-[24px] font-normal text-bodyGray">
                  Price 13GB :
                </p>
                <p className="text-white font-montserrat font-semibold text-sm leading-[28px]">
                  $200.87
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2">
              <div className="flex gap-3">
                <Image src={CheckIcon} alt="icon" />
                <p className="font-montserrat font-normal text-base text-white leading-[32px]">
                  Unlimited traffic
                </p>
              </div>

              <div className="flex gap-3">
                <Image src={CheckIcon} alt="icon" />
                <p className="font-montserrat font-normal text-base text-white leading-[32px]">
                  Unlimited traffic
                </p>
              </div>

              <div className="flex gap-3">
                <Image src={CheckIcon} alt="icon" />
                <p className="font-montserrat font-normal text-base text-white leading-[32px]">
                  99.9% uptime
                </p>
              </div>

              <div className="flex gap-3">
                <Image src={CheckIcon} alt="icon" />
                <p className="font-montserrat font-normal text-base text-white leading-[32px]">
                  Premium ISP provider
                </p>
              </div>

              <div className="flex gap-3">
                <Image src={CheckIcon} alt="icon" />
                <p className="font-montserrat font-normal text-base text-white leading-[32px]">
                  SOCKS5 supported
                </p>
              </div>

              <div className="flex gap-3">
                <Image src={CheckIcon} alt="icon" />
                <p className="font-montserrat font-normal text-base text-white leading-[32px]">
                  Dedicated
                </p>
              </div>

              <div className="flex gap-3">
                <Image src={CheckIcon} alt="icon" />
                <p className="font-montserrat font-normal text-base text-white leading-[32px]">
                  Dedicated
                </p>
              </div>

              <div className="flex gap-3">
                <Image src={CheckIcon} alt="icon" />
                <p className="font-montserrat font-normal text-base text-white leading-[32px]">
                  API access
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-[56px] py-[55px] px-[38px]">
            <div className="flex flex-col gap-[25px]">
              <div className="flex items-center justify-between">
                <p className="text-bodyGray text-sm font-normal leading-[28px] font-montserrat">
                  Price per proxy
                </p>
                <p className="text-white font-semibold font-montserrat text-lg leading-[36px]">
                  $6.50
                </p>
              </div>

              <div className="flex items-center justify-between">
                <p className="text-bodyGray text-sm font-normal leading-[28px] font-montserrat">
                  Discount
                </p>
                <p className="text-white font-semibold font-montserrat text-lg leading-[36px]">
                  10%
                </p>
              </div>

              <div className="flex items-center justify-between">
                <p className="text-bodyGray text-sm font-normal leading-[28px] font-montserrat">
                  Total
                </p>
                <p className="text-white font-semibold font-montserrat text-lg leading-[36px]">
                  $5.85
                </p>
              </div>
            </div>

            <Button variant={"primary"} fullWidth={true}>
              Buy Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingProxy;
