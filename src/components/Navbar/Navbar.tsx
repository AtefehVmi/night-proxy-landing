import Logo from "../../../public/img/logo/logo.svg";
import Button from "../Button/Button";
import React, { useState } from "react";
import { cn } from "@/utils/cn";

interface NavbarProps {
  className?: string;
}

const navbarItems = ["Products", "Pricing", "Blog", "FAQ"];

const Navbar: React.FC<NavbarProps> = ({ className }) => {
  const [activeTab, setActiveTab] = useState<string | null>(null);

  const handleTabClick = (item: string) => {
    setActiveTab(item);
  };

  return (
    <div
      className={`${className} flex items-center justify-evenly lg:justify-around py-4 lg:py-8 border-b-[1px] border-headerBorder`}
    >
      <div className="hidden lg:block cursor-pointer">
        <Logo />
      </div>
      <div className="md:hidden cursor-pointer">
        <Logo height={30} />
      </div>

      <ul className="flex gap-4 lg:gap-8 font-normal text-sm lg:text-base leading-6 lg:leading-8 font-montserrat">
        {navbarItems.map((item, index) => (
          <li
            key={index}
            onClick={() => handleTabClick(item)}
            className={cn(
              "cursor-pointer",
              item !== activeTab ? "text-bodyGray" : "text-white"
            )}
          >
            <div className="flex flex-col">
              {item}
              {item !== activeTab ? (
                ""
              ) : (
                <span className="w-6 h-[2px] text-transparent bg-accentMain rounded-3xl">
                  -
                </span>
              )}
            </div>
          </li>
        ))}
      </ul>

      <div className="flex gap-1">
        <Button variant="tertiary">Login</Button>
        <Button variant="primary">Buy Now</Button>
      </div>
    </div>
  );
};

export default Navbar;
