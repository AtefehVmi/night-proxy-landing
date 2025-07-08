"use client";

import { cn } from "@/utils/cn";
import Link from "next/link";
import { usePathname } from "next/navigation";

const productItems = [
  { name: "Residential", href: "/products/rotating-residential" },
  { name: "Datacenter", href: "/products/datacenter" },
  { name: "LTE Mobile", href: "/products/mobile" },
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
                  "hover:bg-background500 transition-colors",
                  isActive
                    ? "bg-background500 text-white font-medium"
                    : "text-backgroundGrey"
                )}
              >
                {product.name}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProductsDropdown;
