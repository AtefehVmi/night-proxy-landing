import Logo from "../../../public/img/logo/logo.svg";
import Cross from "../../../public/img/icons/cross.svg?url";
import Image from "next/image";
import React from "react";
import { cn } from "@/utils/cn";
import Button from "../Button/Button";
import Link from "next/link";

interface HamburgerMenuProps {
  setCloseMenu?: () => void;
  navbarItems?: string[];
  activeTab?: string | null;
  handleTabClick?: (item: string) => void;
}

const HamburgerMenu: React.FC<HamburgerMenuProps> = ({
  setCloseMenu,
  navbarItems = [],
  activeTab,
  handleTabClick,
}) => {
  return (
    <div className="absolute z-50 top-0 pb-9 flex flex-col justify-between bg-backgroundMain h-screen w-screen px-5 left-1/2 transform -translate-x-1/2">
      <div className="flex flex-col gap-10 pt-4">
        <header className="flex justify-between">
          <Logo height={30} />

          <Image
            className="transition-transform duration-300"
            src={Cross}
            width={24}
            height={24}
            onClick={setCloseMenu}
            alt="close menu"
          />
        </header>

        <ul className="flex flex-col gap-4 font-normal text-base leading-8 font-montserrat">
          {navbarItems.map((item: string, index: number) => (
            <li
              key={index}
              onClick={() => handleTabClick?.(item)}
              className={cn(
                "cursor-pointer border-[1px] rounded-xl px-3 py-2",
                item !== activeTab
                  ? "text-bodyGray border-bodyGray"
                  : "text-white border-white bg-background500"
              )}
            >
              <div className="flex flex-col">{item}</div>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col items-center gap-3">
        <Link href={"https://dashboard.coreproxy.io"} className="w-full">
          <Button className="w-full" variant="tertiary">
            Login
          </Button>
        </Link>
        <Link href={"https://dashboard.coreproxy.io"} className="w-full">
          <Button variant="primary" className="w-full">
            Buy Now
          </Button>
        </Link>
      </div>
    </div>
  );
};
export default HamburgerMenu;
