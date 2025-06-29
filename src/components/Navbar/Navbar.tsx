import MenuIcon from "public/img/icons/bars-sort.svg?url";
import Button from "@/components/Button/Button";
import React, { useState } from "react";
import { cn } from "@/utils/cn";
import { useScreenContext } from "@/contexts/ScreenContext";
import FullLogo from "public/img/logo/logo_full.png";
import HamburgerMenu from "@/components/HamburgerMenu/HamburgerMenu";
import Image from "next/image";
import Link from "next/link";

interface NavbarProps {
  className?: string;
}

const navbarItems = ["Products", "Pricing", "FAQ"];

const Navbar: React.FC<NavbarProps> = ({ className }) => {
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const { isDesktopScreen } = useScreenContext();
  const [openMenu, setOpenMenu] = useState(false);

  const handleTabClick = (item: string) => {
    setActiveTab(item);
  };

  return isDesktopScreen ? (
    <div
      className={`${className} flex items-center justify-evenly lg:justify-around py-4 lg:py-8 border-b-[1px] border-headerBorder`}
    >
      <Link href={"/"}>
        <Image src={FullLogo} width={187} quality={95} alt="CoreProxy" />
      </Link>

      <ul className="flex gap-4 lg:gap-8 font-normal text-sm lg:text-base leading-6 lg:leading-8 font-montserrat">
        {navbarItems.map((item, index) => (
          <li
            key={index}
            onClick={() => handleTabClick(item)}
            className={cn(
              "cursor-pointer hover:text-white",
              item !== activeTab ? "text-bodyGray" : "text-white"
            )}
          >
            <Link className="flex flex-col" href={`/#${item.toLowerCase()}`}>
              {item}
              {item !== activeTab ? (
                ""
              ) : (
                <span className="w-6 h-[2px] text-transparent bg-accentMain rounded-3xl">
                  -
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>

      <div className="flex gap-1">
        <Link href={"https://dashboard.coreproxy.io"}>
          <Button variant="tertiary">Login</Button>
        </Link>
        <Link href={"https://dashboard.coreproxy.io"}>
          <Button variant="primary">Buy Now</Button>
        </Link>
      </div>
    </div>
  ) : (
    <div
      className={`${className} flex items-center justify-between px-4 border-b-[1px] border-headerBorder ${
        openMenu ? "pb-36 pt-4" : "py-4"
      }`}
    >
      <Link href={"/"}>
        <Image src={FullLogo} width={130} quality={95} alt="CoreProxy" />
      </Link>
      {openMenu && (
        <HamburgerMenu
          navbarItems={navbarItems}
          handleTabClick={handleTabClick}
          activeTab={activeTab}
          setCloseMenu={() => setOpenMenu(false)}
        />
      )}

      <Image
        className="transition-transform duration-300"
        src={MenuIcon}
        onClick={() => setOpenMenu(!openMenu)}
        alt="menu"
      />
    </div>
  );
};

export default Navbar;
