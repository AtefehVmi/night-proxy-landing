"use client";

import React, { JSX, useMemo, useRef } from "react";
import { motion } from "framer-motion";

import { cn } from "@/utils/cn";

interface Plan {
  feature: string[];
  price1GB: number;
  price13GB: number;
}

interface PricingTab {
  label: string;
  icon: JSX.Element;
  plan: Plan;
}

interface PricingTabTypes {
  [key: string]: PricingTab;
}

interface PropTypes {
  pricingTabs: PricingTabTypes;
  activeTab: keyof PricingTabTypes;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onTabChange: any;
}

const PricingFilter = ({ pricingTabs, activeTab, onTabChange }: PropTypes) => {
  const directionRef = useRef("right");

  const tabHeader = useMemo(() => {
    return Object.keys(pricingTabs) as Array<keyof typeof pricingTabs>;
  }, [pricingTabs]);

  const handleTabChange = (nextTab: keyof typeof pricingTabs) => () => {
    const prevTabIndex = tabHeader.indexOf(activeTab);
    const nextTabIndex = tabHeader.indexOf(nextTab);

    directionRef.current = prevTabIndex < nextTabIndex ? "right" : "left";
    onTabChange(nextTab);
  };

  return (
    <>
      {/*pager*/}
      <div className="flex gap-1 md:gap-[33px] whitespace-nowrap items-center justify-center xl:justify-around bg-background1 py-4 px-6 border-[1px] border-[#FFFFFF08] rounded-xl md:rounded-2xl mx-0 md:mx-[90px] lg:mx-[230px] xl:mx-[351.5px]">
        {tabHeader.map((item) => {
          const isActive = item === activeTab;
          return (
            <div
              key={item}
              className="relative flex items-center justify-center rounded-lg md:rounded-2xl"
            >
              {isActive && (
                <motion.div
                  layoutId="bg"
                  className="absolute min-h-10 md:min-h-[52px] w-full rounded-lg md:rounded-2xl bg-background2 px-1 md:px-6 py-[10px]"
                />
              )}
              <button
                onClick={handleTabChange(item)}
                className={cn(
                  "relative z-10 font-montserrat font-semibold leading-5 md:leading-[32px] flex gap-1 md:gap-2 md:h-[52px] max-h-[52px] min-h-5 md:min-h-[52px] items-center justify-center rounded-2xl px-[5px] md:px-4 !text-xs md:!text-base transition-colors duration-500 ease-in-out",
                  isActive ? "text-white" : "text-textGray"
                )}
              >
                <span>
                  {React.cloneElement(pricingTabs[item].icon, {
                    fill: isActive ? "#FFFFFF" : "#FFFFFFC7",
                  })}
                </span>
                <span>{pricingTabs[item].label}</span>
              </button>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default PricingFilter;
