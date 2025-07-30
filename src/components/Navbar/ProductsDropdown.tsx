"use client";

import { cn } from "@/utils/cn";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import RotatingResiIcon from "public/img/dropdown/home-location-alt.svg";
import StaticResiIcon from "public/img/dropdown/archive.svg";
import UnlimitedResiIcon from "public/img/dropdown/marker-time.svg";
import RotatingDataIcon from "public/img/dropdown/database.svg";
import StaticDataIcon from "public/img/dropdown/network.svg";
import MobileIcon from "public/img/dropdown/mobile-button.svg";
import ArrowIcon from "public/img/icons/arrow-small-right.svg";

const productItems = [
  {
    name: "Rotating Residential",
    href: "/products/rotating-residential",
    description: "120M+ IPs accros 195 Countries",
    icon: RotatingResiIcon,
  },
  {
    name: "Static Residential",
    href: "/products/static-residential",
    description: "Dedicated Unlimited Residential IPs",
    icon: StaticResiIcon,
  },
  {
    name: "Unlimited Residential",
    href: "/products/unlimited-residential",
    description: "Geotargetting & Unlimited Residentials",
    icon: UnlimitedResiIcon,
  },
  {
    name: "Rotating Datacenter",
    href: "/products/rotating-datacenter",
    icon: RotatingDataIcon,
  },
  {
    name: "Static Datacenter",
    href: "/products/static-datacenter",
    icon: StaticDataIcon,
  },
  { name: "LTE Mobile", href: "/products/mobile", icon: MobileIcon },
];

const ProductsDropdown = ({ className }: { className?: string }) => {
  const pathname = usePathname();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [gridHeight, setGridHeight] = useState(0);

  useEffect(() => {
    if (gridRef.current) {
      setGridHeight(gridRef.current.offsetHeight);
    }
  }, []);

  return (
    <div className={cn(className, "z-30")}>
      <div className="bg-backgroundMain rounded-xl mt-4 px-5 py-[18px]">
        <div className="pb-4 border-b border-background1 flex items-center gap-2">
          <p className="text-white text-sm font-semibold leading-7">
            Residential Proxy
          </p>
          <p className="text-xs text-background200">&</p>
          <p className="text-white text-sm font-semibold leading-7">
            Proxy Services
          </p>
        </div>

        <div className="relative mt-4 w-[696px]">
          <div
            className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-background500"
            style={{ height: gridHeight }}
          />

          <div ref={gridRef} className="grid grid-cols-2 gap-4 *:rounded-2xl">
            {productItems.map((product, i) => {
              const isActive = pathname.startsWith(product.href);
              const isHovered = hoveredIndex === i;

              return (
                <Link
                  key={product.name}
                  href={product.href}
                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={cn(
                    "relative block rounded-2xl",
                    isActive ? "font-medium text-white" : "text-backgroundGrey"
                  )}
                >
                  <div className="flex items-center justify-between py-1.5">
                    <div className="flex items-center gap-2 relative">
                      <div
                        style={{
                          background: "#0052F252",
                          backdropFilter: "blur(12px)",
                          boxShadow: "0 0 10px 3px #0052F2cc",
                        }}
                        className={cn(
                          "h-1.5 w-5 z-10 rounded-full absolute bottom-1 left-2 transition-opacity duration-200",
                          isHovered || isActive ? "opacity-75" : "opacity-0"
                        )}
                      />

                      <div
                        className={cn(
                          "rounded z-30",
                          isHovered || isActive
                            ? "bg-background400"
                            : "bg-background1"
                        )}
                      >
                        <product.icon className="m-3" />
                      </div>

                      <div>
                        <p className="text-gray_300 text-base">
                          {product.name}
                        </p>
                        <p className="text-xs text-gray_600">
                          {product.description ?? "45M+ IPS in 120 Country"}
                        </p>
                      </div>
                    </div>

                    {(isHovered || isActive) && <ArrowIcon />}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsDropdown;
