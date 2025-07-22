"use client";

import DatabaseIcon from "@/components/icons/DatabaseIcon";
import HomeIcon from "@/components/icons/HomeIcon";
import HomeIcon2 from "public/img/icons/home-location-alt.svg";
import MobileIcon from "@/components/icons/MobileIcon";
import CheckIcon from "public/img/icons/check.svg";

import PricingCard from "./PricingCard";
import { useEffect, useState } from "react";
import PricingFilter from "./PricingFilter";
import useFetch from "@/hooks/useFetch";
import { getPricings } from "@/services/Api";
import Link from "next/link";
import Button from "@/components/Button/Button";
import DurationRange from "./Ranges/DurationRange";
import QuantityRange from "./Ranges/QuantityRange";
import Loader from "@/components/Loader/Loader";

interface PricingProxyProps {
  className?: string;
}

const pricingTabs = {
  residential: {
    label: "Residential",
    key: "residential",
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
    },
  },
  datacenter: {
    label: "Datacenter",
    key: "datacenter",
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
    },
  },
  mobile: {
    label: "LTE Mobile",
    key: "mobile",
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
    },
  },
};

const PricingProxy: React.FC<PricingProxyProps> = ({ className }) => {
  const [activeTab, setActiveTab] =
    useState<keyof typeof pricingTabs>("residential");
  const [activeCard, setActiveCard] = useState<string | null>(null);
  const [gigRange, setGigRange] = useState([1]);
  const [activeProduct, setActiveProduct] = useState<any>();
  const [selectedDurationIndex, setSelectedDurationIndex] = useState(0);

  const durationBasedProducts = [3, 7, 4, 8];
  const isDurationBased = durationBasedProducts.includes(activeProduct?.id);

  const onChangeDuration = (values: number[]) => {
    setSelectedDurationIndex(values[0]);
  };

  const { data, loading } = useFetch(getPricings, true);

  const activefeatures = pricingTabs[activeTab].plan.feature;

  useEffect(() => {
    const defaultProduct = data?.[activeTab]?.[0];
    if (defaultProduct) {
      setActiveProduct(defaultProduct);
      setSelectedDurationIndex(0);
      setActiveCard(defaultProduct.name);
    }
  }, [activeTab, data]);

  function onChangeGig(values: number[]) {
    setGigRange(values);
  }

  const handleProductChange = (product: any) => {
    setActiveProduct(product);
    setSelectedDurationIndex(0);
    setActiveCard(product.name);
  };

  const getUnit = () => {
    if (activeProduct?.id === 2) {
      return "GB";
    }
    return "Plan";
  };

  return (
    <div
      className={`${className} flex flex-col gap-8 md:gap-[56px]`}
      id="pricing"
    >
      <div className="flex flex-col items-center justify-center gap-4 lg:px-[295px]">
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
          {data?.[activeTab].map((product) => (
            <PricingCard
              key={product.name}
              title={product.display_name}
              description="GB"
              isActive={activeCard === product.name}
              icon={<HomeIcon2 />}
              onClick={() => {
                handleProductChange(product);
              }}
            />
          ))}
        </div>

        <div className="grid gap-10 md:gap-0 grid-cols-1 md:grid-cols-[475px_calc(100%_-_475px)] xl:grid-cols-[535px_calc(100%_-_535px)] rounded-3xl bg-background2 border-[1px] border-[#FFFFFF1A]">
          <div className="flex flex-col gap-4 pt-5 md:py-8 px-4 md:px-8">
            {isDurationBased ? (
              <DurationRange
                plans={activeProduct.plans}
                selectedDurationIndex={selectedDurationIndex}
                onChange={onChangeDuration}
              />
            ) : (
              <QuantityRange
                min={1}
                max={500}
                values={gigRange}
                onChange={onChangeGig}
              />
            )}
            <div className="rounded-xl bg-background1 p-1 md:p-3 flex items-center justify-between">
              <div className="flex items-center gap-1">
                <p className="font-montserrat text-xs leading-[24px] font-normal text-bodyGray">
                  Price:
                </p>
                <p className="text-white font-montserrat font-semibold text-sm leading-[28px]">
                  $
                  {isDurationBased
                    ? activeProduct?.plans?.[selectedDurationIndex]?.price
                    : activeProduct?.plans?.[0]?.price ?? 2}
                </p>
              </div>

              <div className="flex items-center gap-1">
                <p className="font-montserrat text-xs leading-[24px] font-normal text-bodyGray">
                  Price Per {gigRange[0]} {getUnit()}:
                </p>
                <p className="text-white font-montserrat font-semibold text-sm leading-[28px]">
                  $
                  {isDurationBased
                    ? activeProduct?.plans?.[selectedDurationIndex]?.price
                    : (activeProduct?.plans?.[0]?.price * gigRange[0]).toFixed(
                        2
                      )}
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
                    Unit Price:
                  </p>
                  <p className="text-white font-semibold font-montserrat text-base md:text-lg leading-[36px]">
                    $
                    {isDurationBased
                      ? activeProduct?.plans?.[selectedDurationIndex]?.price
                      : activeProduct?.plans?.[0]?.price ?? 2}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-bodyGray text-sm font-normal leading-[28px] font-montserrat">
                    Total Price
                  </p>
                  <div className="text-white font-semibold font-montserrat text-base md:text-lg leading-[36px] flex">
                    $
                    {loading ? (
                      <Loader />
                    ) : isDurationBased ? (
                      activeProduct?.plans?.[selectedDurationIndex]?.price
                    ) : (
                      (activeProduct?.plans?.[0]?.price * gigRange[0]).toFixed(
                        2
                      )
                    )}
                  </div>
                </div>
              </div>
              <Link href={"https://dashboard.coreproxy.io"} className="w-full">
                <Button variant={"primary"} fullWidth={true}>
                  Buy Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingProxy;
