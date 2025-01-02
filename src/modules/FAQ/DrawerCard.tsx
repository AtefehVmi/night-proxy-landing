import React from "react";
import { motion } from "framer-motion";
import CaretDown from "../../../public/img/icons/CaretDown.svg";
import CaretRight from "../../../public/img/icons/CaretRight.svg";
import { cn } from "@/utils/cn";
import Image from "next/image";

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
          "rounded-[14px] flex flex-col cursor-pointer p-8 bg-background2"
        )}
        onClick={onClick}
      >
        <h4
          className={
            "flex items-center justify-between text-white text-xl leading-[40px] font-montserrat font-semibold"
          }
        >
          {heading}

          {isOpen ? (
            <div className="flex items-center justify-center h-[50px] w-[50px] bg-primary rounded-xl">
              <Image src={CaretRight} alt="icon" />
            </div>
          ) : (
            <div className="flex items-center justify-center h-[50px] w-[50px] bg-background400 rounded-xl">
              <Image src={CaretDown} alt="icon" />
            </div>
          )}
        </h4>
        <motion.p
          className={`text-base font-normal max-w-[715px] leading-[32px] font-montserrat text-bodyGray mt-[5px]`}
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
  );
};

export default DrawerCard;
