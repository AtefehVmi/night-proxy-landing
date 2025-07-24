"use client";

import React, { useState } from "react";
import DrawerCard from "./DrawerCard";

interface FAQProps {
  className?: string;
}

const FAQ_DATA = [
  {
    heading: "What types of proxies do you offer?",
    text: "We currently offer Rotating & Static & Unlimited Residential, Rotating & Static Datacenter, Mobile LTE.",
  },
  {
    heading: "What payment methods do you accept?",
    text: "We currently accept numerous cryptocurrencies.",
  },
  {
    heading: "Do you have any websites blocked?",
    text: "Only our rotating residential proxies have some websites like paypal & hotmail blocked.",
  },
  {
    heading: "How can I contact support?",
    text: "You can contact support through our telegram or discord.",
  },
];

const FAQ: React.FC<FAQProps> = ({ className }) => {
  const [expandedItem, setExpandedItem] = useState<number | null>(null);

  const handleItemClick = (index: number) => {
    if (index === expandedItem) {
      setExpandedItem(null);
    } else {
      setExpandedItem(index);
    }
  };

  const cards = FAQ_DATA.map((card, index) => {
    return (
      <DrawerCard
        key={index}
        heading={card.heading}
        text={card.text}
        isOpen={expandedItem === index}
        onClick={() => handleItemClick(index)}
      />
    );
  });

  return (
    <div className={`${className}`} id="faq">
      <div className="flex flex-col items-center justify-center gap-4 xl:px-[295px]">
        <p className="text-white font-montserrat font-semibold text-sm md:text-[25px] lg:text-[32px] leading-10 md:leading-[64px] whitespace-nowrap">
          Frequently Asked Questions
        </p>
        <p className="font-montserrat whitespace-nowrap text-bodyGray font-normal text-xs md:text-sm lg:text-base leading-[32px]">
          Choose your suitable plan and start your journey
        </p>
      </div>

      <div className="flex flex-col gap-3 md:gap-[30px] mt-8 md:mt-[56px] md:px-[60px] xl:px-[224px]">
        {cards}
      </div>
    </div>
  );
};

export default FAQ;
