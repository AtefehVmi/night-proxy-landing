import DatabaseIcon from "../../components/icons/DatabaseIcon";
import HomeIcon from "../../components/icons/HomeIcon";
import HomeIcon2 from "../../../public/img/icons/home-location-alt.svg";
import MobileIcon from "../../components/icons/MobileIcon";
import ArchiveIcon from "../../../public/img/icons/archive.svg";
import MarkerTimeIcon from "../../../public/img/icons/marker-time.svg";
import CheckIcon from "../../../public/img/icons/check.svg";

import PricingCard from "./PricingCard";
import Button from "../../components/Button/Button";
import { useState } from "react";
import PricingFilter from "./PricingFilter";
import { Range } from "react-range";

interface PricingProxyProps {
  className?: string;
}

const pricingTabs = {
  tab1: {
    label: "Residential",
    icon: <HomeIcon fill="#FFFFFFC7" width={18} height={18} />,
    plan: {
      feature: [
        "Unlimited traffic",
        "Unlimited traffic",
        "99.9% uptime",
        "Premium ISP providers",
        "SOCKS5 supported",
        "Dedicated",
        "Dedicated",
        "API access",
      ],
      price1GB: 9.87,
      price13GB: 200.87,
    },
  },
  tab2: {
    label: "Data Center",
    icon: <DatabaseIcon fill="#FFFFFFC7" width={18} height={18} />,
    plan: {
      feature: [
        "Unlimited traffic",
        "Unlimited traffic",
        "99.9% uptime",
        "Premium ISP providers",
        "SOCKS5 supported",
        "Dedicated",
        "Dedicated",
        "API access",
      ],
      price1GB: 9.87,
      price13GB: 200.87,
    },
  },
  tab3: {
    label: "LTE Mobile",
    icon: <MobileIcon fill="#FFFFFFC7" width={18} height={18} />,
    plan: {
      feature: [
        "Unlimited traffic",
        "Unlimited traffic",
        "99.9% uptime",
        "Premium ISP providers",
        "SOCKS5 supported",
        "Dedicated",
        "Dedicated",
        "API access",
      ],
      price1GB: 9.87,
      price13GB: 200.87,
    },
  },
};

const PricingProxy: React.FC<PricingProxyProps> = ({ className }) => {
  const [activeTab, setActiveTab] = useState<keyof typeof pricingTabs>("tab1");
  const [activeCard, setActiveCard] = useState<string | null>(null);
  const [gigRange, setGigRange] = useState([1]);

  const activePrice1GB = pricingTabs[activeTab].plan.price1GB;
  const activePrice13GB = pricingTabs[activeTab].plan.price13GB;

  const activefeatures = pricingTabs[activeTab].plan.feature;

  function onChangeGig(values: number[]) {
    setGigRange(values);
  }

  const handleCardClick = (cardTitle: string) => {
    setActiveCard(cardTitle);
  };

  return (
    <div className={`${className} flex flex-col gap-8 md:gap-[56px]`}>
      <div className="flex flex-col items-center justify-center gap-4 lg:mx-[295px]">
        <p className="text-white font-montserrat font-semibold text-sm md:text-[25px] lg:text-[32px] leading-5 md:leading-[64px]">
          Pricing Packages
        </p>
        <p className="text-bodyGray font-montserrat font-normal text-xs md:text-sm lg:text-base leading-[32px] text-center">
          Choose your suitable plan and start your journey
        </p>
      </div>

      <PricingFilter
        pricingTabs={pricingTabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <div className="grid grid-cols-1 xl:grid-cols-[calc(100%_-_872px)_872px] place-content-center gap-6">
        <div className="flex flex-col gap-3">
          <PricingCard
            title="Rotating Residential"
            description="GB"
            isActive={activeCard === "Rotating Residential"}
            icon={<HomeIcon2 />}
            onClick={() => {
              handleCardClick("Rotating Residential");
            }}
          />

          <PricingCard
            title="Unlimited Residential"
            description="Plan"
            isActive={activeCard === "Unlimited Residential"}
            icon={<MarkerTimeIcon />}
            onClick={() => {
              handleCardClick("Unlimited Residential");
            }}
          />

          <PricingCard
            title="Static Residential"
            description="Plan"
            isActive={activeCard === "Static Residential"}
            icon={<ArchiveIcon />}
            onClick={() => {
              handleCardClick("Static Residential");
            }}
          />
        </div>

        <div className="grid gap-10 md:gap-0 grid-cols-1 md:grid-cols-[475px_calc(100%_-_475px)] xl:grid-cols-[535px_calc(100%_-_535px)] rounded-3xl bg-background2 border-[1px] border-[#FFFFFF1A]">
          <div className="flex flex-col gap-4 pt-5 md:py-8 px-4 md:px-8">
            {/* range */}
            <div className="w-full min-w-[200px] md:min-w-[300px] max-w-[471px] flex items-center justify-between gap-[30px]">
              <div className="w-full min-w-[250px] md:max-w-[471px] h-auto">
                <Range
                  onChange={onChangeGig}
                  values={gigRange}
                  min={1}
                  max={500}
                  renderTrack={({ props, children }) => {
                    const percentage = ((gigRange[0] - 1) / (500 - 1)) * 100; // Calculate the percentage of the filled track
                    return (
                      <div
                        {...props}
                        className="relative h-[14px] w-full max-w-[584px] rounded-[20px]"
                        style={props.style}
                      >
                        <div
                          className="absolute h-full bg-primary rounded-[20px]"
                          style={{ width: `${percentage}%` }}
                        />
                        <div
                          className="absolute h-full bg-background400 right-0 rounded-[20px]"
                          style={{ width: `${100 - percentage}%` }}
                        />
                        {children}
                      </div>
                    );
                  }}
                  renderThumb={({ props }) => (
                    <div
                      {...props}
                      key={props.key}
                      className="relative shadow-range-thumb w-6 h-6 border-[4px] border-white rounded-full bg-primary outline-none"
                    ></div>
                  )}
                />
              </div>
            </div>

            <div className="rounded-xl bg-background1 p-1 md:p-3 flex items-center justify-between">
              <div className="flex items-center gap-1">
                <p className="font-montserrat text-xs leading-[24px] font-normal text-bodyGray">
                  Price 1GB :
                </p>
                <p className="text-white font-montserrat font-semibold text-sm leading-[28px]">
                  ${activePrice1GB}
                </p>
              </div>

              <div className="flex items-center gap-1">
                <p className="font-montserrat text-xs leading-[24px] font-normal text-bodyGray">
                  Price 13GB :
                </p>
                <p className="text-white font-montserrat font-semibold text-sm leading-[28px]">
                  ${activePrice13GB}
                </p>
              </div>
            </div>

            {/*active features */}
            <div className="grid grid-cols-1 md:grid-cols-2 whitespace-nowrap gap-3 md:gap-[31px]">
              {activefeatures.map((feature, index) => (
                <div
                  className="flex items-center justify-start gap-3"
                  key={index}
                >
                  <CheckIcon />
                  <p className="font-montserrat font-normal text-xs md:text-sm lg:text-base text-white leading-[32px]">
                    {feature}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center md:flex-row">
            <div className="block mb-7 md:hidden w-[265px] h-[1px] text-transparent bg-background500 text-center">
              -
            </div>

            <div className="hidden md:block w-[1px] h-[308px] text-transparent bg-background500 text-center">
              -
            </div>
            <div className="flex flex-col w-full gap-8 md:gap-[56px] pb-5 md:py-[55px] px-[38px]">
              <div className="flex flex-col gap-3 md:gap-[25px]">
                <div className="flex items-center justify-between">
                  <p className="text-bodyGray text-sm font-normal leading-[28px] font-montserrat">
                    Price per proxy
                  </p>
                  <p className="text-white font-semibold font-montserrat text-base md:text-lg leading-[36px]">
                    $6.50
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-bodyGray text-sm font-normal leading-[28px] font-montserrat">
                    Discount
                  </p>
                  <p className="text-white font-semibold font-montserrat text-base md:text-lg leading-[36px]">
                    10%
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-bodyGray text-sm font-normal leading-[28px] font-montserrat">
                    Total
                  </p>
                  <p className="text-white font-semibold font-montserrat text-base md:text-lg leading-[36px]">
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
    </div>
  );
};

export default PricingProxy;
