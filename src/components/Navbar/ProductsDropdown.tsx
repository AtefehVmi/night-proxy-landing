"use client";

import { cn } from "@/utils/cn";
import Link from "next/link";
import { usePathname } from "next/navigation";
import RotatingResiIcon from "public/img/dropdown/home-location-alt.svg";
import StaticResiIcon from "public/img/dropdown/archive.svg";
import UnlimitedResiIcon from "public/img/dropdown/marker-time.svg";
import RotatingDataIcon from "public/img/dropdown/database.svg";
import StaticDataIcon from "public/img/dropdown/network.svg";
import MobileIcon from "public/img/dropdown/mobile-button.svg";

const productItems = [
  {
    name: "Rotating Residential",
    href: "/products/rotating-residential",
    icon: RotatingResiIcon,
  },
  {
    name: "Static Residential",
    href: "/products/static-residential",
    icon: StaticResiIcon,
  },
  {
    name: "Unlimited Residential",
    href: "/products/unlimited-residential",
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

  return (
    <div className={cn(className, "z-30")}>
      <div className="bg-backgroundMain rounded-2xl border border-background200 mt-4">
        <div className="flex flex-col *:py-2 *:pl-4 w-[280px] *:rounded-2xl">
          {productItems.map((product) => {
            const isActive = pathname.startsWith(product.href);
            return (
              <Link
                key={product.name}
                href={product.href}
                className={cn(
                  "hover:bg-background500 transition-colors text-sm leading-7 *:hover:text-white",
                  isActive
                    ? "bg-background500 *:text-white font-medium"
                    : "*:text-backgroundGrey"
                )}
              >
                <div className="flex items-center gap-2">
                  <product.icon />
                  {product.name}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProductsDropdown;
