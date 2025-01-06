import React from "react";
import { motion } from "framer-motion";
import CaretDown from "../../../public/img/icons/CaretDown.svg";
import CaretRight from "../../../public/img/icons/CaretRight.svg";
import { cn } from "@/utils/cn";

const DrawerCard = ({
  heading,
  text,
  isOpen,
  onClick,
}: {
  heading: string;
  text: string;
  isOpen: boolean;
  onClick: () => void;
}) => {
  return (
    <div className="transition-all duration-200 select-none">
      <div
        className={cn(
          "rounded-[15px] relative overflow-hidden",
          isOpen ? "p-[1px]" : "p-0"
        )}
        style={
          isOpen
            ? {
                background:
                  "linear-gradient(to bottom right, #0052F2 6%, #FFFFFF7A 12%, rgba(255, 255, 255, 0.08) 20%)",
              }
            : {}
        }
      >
        <div
          className={cn(
            "rounded-[14px] flex flex-col cursor-pointer p-4 md:p-8 bg-background2"
          )}
          onClick={onClick}
        >
          <h4
            className={
              "flex items-center pr-2 justify-between text-white text-sm md:text-base lg:text-xl leading-8 md:leading-[40px] font-montserrat font-semibold"
            }
          >
            {heading}

            {isOpen ? (
              <div className="flex items-center justify-center h-8 w-11 md:h-[50px] md:w-[50px] bg-primary rounded-xl">
                <CaretRight />
              </div>
            ) : (
              <div className="flex items-center justify-center h-7 w-11 md:h-[50px] md:w-[50px] bg-background400 rounded-xl">
                <CaretDown />
              </div>
            )}
          </h4>
          <motion.p
            className={`text-xs md:text-sm lg:text-base font-normal max-w-[600px] lg:max-w-[715px] leading-5 md:leading-[32px] font-montserrat text-bodyGray mt-[5px]`}
            animate={
              isOpen
                ? {
                    height: "100%",
                    overflow: "auto",
                  }
                : {
                    height: "1px",
                    overflow: "hidden",
                    padding: 0,
                  }
            }
          >
            {text}
          </motion.p>
        </div>
      </div>
    </div>
  );
};

export default DrawerCard;
