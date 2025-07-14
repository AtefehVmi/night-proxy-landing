"use client";

import React, { useState } from "react";
import { cn } from "@/utils/cn";
import { useScreenContext } from "@/contexts/ScreenContext";
import Button from "@/components/Button/Button";
import HamburgerMenu from "@/components/HamburgerMenu/HamburgerMenu";
import ProductsDropdown from "./ProductsDropdown";
import style from "./Navbar.module.css";

import MenuIcon from "public/img/icons/bars-sort.svg?url";
import FullLogo from "public/img/logo/logo_full.png";
import AngleDownIcon from "public/img/icons/angle-down.svg";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavbarProps {
  className?: string;
}

const navbarItems = ["Products", "Pricing", "Blog", "FAQ"];

const Navbar: React.FC<NavbarProps> = ({ className }) => {
  const { isDesktopScreen } = useScreenContext();
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);
  const [openMenu, setOpenMenu] = useState(false);
  const pathname = usePathname();

  const showDropdown = hoveredTab === "Products";

  return isDesktopScreen ? (
    <div
      className={cn(
        className,
        "flex items-center justify-evenly lg:justify-around py-4 lg:py-8 border-b-[1px] border-headerBorder"
      )}
    >
      <Link href="/">
        <Image src={FullLogo} width={187} quality={95} alt="CoreProxy" />
      </Link>

      <ul className="flex gap-4 lg:gap-8 font-normal text-sm lg:text-base leading-6 lg:leading-8 font-montserrat">
        {navbarItems.map((item, index) => {
          const isRouteActive =
            item === "Products"
              ? pathname && pathname.includes("products")
              : pathname === `/#${item.toLowerCase()}`;

          return (
            <li
              key={index}
              onMouseEnter={() => setHoveredTab(item)}
              onMouseLeave={() => setHoveredTab(null)}
              className={cn(
                "relative group cursor-pointer hover:text-white",
                isRouteActive ? "text-white" : "text-bodyGray",
                item === "Products" && style.li
              )}
            >
              <Link
                href={item === "Blog" ? "/blogs" : `/#${item.toLowerCase()}`}
                className="flex items-center gap-1"
              >
                {item}
                {item === "Products" && (
                  <AngleDownIcon
                    className={cn(
                      "transition-transform duration-300",
                      isRouteActive ? "text-white" : "text-bodyGray",
                      style.arrow
                    )}
                  />
                )}
              </Link>

              <span
                className={cn(
                  "absolute -bottom-1 left-0 w-6 h-[2px] bg-accentMain rounded-3xl transition-opacity duration-300",
                  isRouteActive ? "opacity-100" : "opacity-0"
                )}
              />

              {item === "Products" && showDropdown && (
                <ProductsDropdown
                  className={cn("absolute top-7 -left-4", style.productMenu)}
                />
              )}
            </li>
          );
        })}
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
      className={cn(
        className,
        "flex items-center justify-between px-4 border-b-[1px] border-headerBorder",
        openMenu ? "pb-36 pt-4" : "py-4"
      )}
    >
      <Link href={"/"}>
        <Image src={FullLogo} width={130} quality={95} alt="CoreProxy" />
      </Link>

      {openMenu && (
        <HamburgerMenu
          navbarItems={navbarItems}
          activeTab={pathname}
          handleTabClick={() => {}}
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
