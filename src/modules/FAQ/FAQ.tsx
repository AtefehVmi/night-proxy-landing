import React, { useState } from "react";
import DrawerCard from "./DrawerCard";

interface FAQProps {
  className?: string;
}

const FAQ_DATA = [
  {
    heading: "What is Webflow and why is it the best website builder?",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  },
  {
    heading: "What is your favorite template from BRIX Templates?",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  },
  {
    heading: "How do you clone a Webflow Template from the Showcase?",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  },
  {
    heading: "Why is BRIX Templates the best Webflow agency out there?",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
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
    <div className={`${className}`}>
      <div className="flex flex-col items-center justify-center gap-4 mx-[295px]">
        <p className="text-white font-montserrat font-semibold text-[32px] leading-[64px] whitespace-nowrap">
          Frequently Asked Questions
        </p>
        <p className="font-montserrat text-bodyGray font-normal text-base leading-[32px]">
          Choose your suitable plan and start your journey
        </p>
      </div>

      <div className="flex flex-col gap-[30px] mt-[56px]">{cards}</div>
    </div>
  );
};

export default FAQ;
