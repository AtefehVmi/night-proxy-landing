"use client";

import Logo from "public/img/logo/logo.svg";
import Cross from "public/img/icons/cross.svg?url";
import Image from "next/image";
import React, { useState } from "react";
import { cn } from "@/utils/cn";
import Button from "../Button/Button";
import Link from "next/link";
import AngleDownIcon from "public/img/icons/angle-down.svg";
import { usePathname } from "next/navigation";

const productItems = [
  { name: "Rotating Residential", href: "/products/rotating-residential" },
  { name: "Static Residential", href: "/products/static-residential" },
  { name: "Unlimited Residential", href: "/products/unlimited-residential" },
  { name: "Rotating Datacenter", href: "/products/rotating-datacenter" },
  { name: "Static Datacenter", href: "/products/static-datacenter" },
  { name: "LTE Mobile", href: "/products/mobile" },
];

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
  const pathname = usePathname();
  const [productsOpen, setProductsOpen] = useState(false);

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
          {navbarItems.map((item, index) => {
            const isProducts = item === "Products";
            const isActive = activeTab === item;

            return (
              <li
                key={index}
                className={cn(
                  "cursor-pointer border-[1px] rounded-xl px-3 py-2 transition-colors",
                  isActive
                    ? "text-white border-white bg-background500"
                    : "text-bodyGray border-bodyGray hover:border-white hover:text-white"
                )}
              >
                <div
                  className="flex items-center justify-between w-full"
                  onClick={() => {
                    if (isProducts) {
                      setProductsOpen((prev) => !prev);
                      handleTabClick?.(item);
                    } else {
                      handleTabClick?.(item);
                    }
                  }}
                >
                  {!isProducts ? (
                    <Link href={`/#${item.toLowerCase()}`} className="w-full">
                      {item}
                    </Link>
                  ) : (
                    <>
                      {item}
                      <AngleDownIcon
                        className={cn(
                          "transition-transform duration-300",
                          productsOpen && "rotate-180"
                        )}
                      />
                    </>
                  )}
                </div>

                {isProducts && productsOpen && (
                  <ul className="mt-2 flex flex-col gap-1 pl-2 border-l border-background400">
                    {productItems.map((product) => {
                      const subActive = pathname.startsWith(product.href);
                      return (
                        <li key={product.href}>
                          <Link
                            href={product.href}
                            className={cn(
                              "block px-2 py-1 rounded-md transition-colors",
                              subActive
                                ? "bg-background400 text-white font-medium"
                                : "text-bodyGray hover:bg-background300"
                            )}
                          >
                            {product.name}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex flex-col items-center gap-3">
        <Link href="https://dashboard.coreproxy.io" className="w-full">
          <Button className="w-full" variant="tertiary">
            Login
          </Button>
        </Link>
        <Link href="https://dashboard.coreproxy.io" className="w-full">
          <Button variant="primary" className="w-full">
            Buy Now
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default HamburgerMenu;
