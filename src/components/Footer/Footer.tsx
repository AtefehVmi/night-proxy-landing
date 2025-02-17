import React from "react";

import DiscordIcon from "public/img/discord.svg";
import TelegramIcon from "public/img/telegram.svg";
import FullLogo from "public/img/logo/logo_full.png";
import Link from "next/link";
import Image from "next/image";

interface FooterProps {
  className?: string;
}

const Footer: React.FC<FooterProps> = ({ className }) => {
  return (
    <footer className={`${className}`}>
      <div>
        <div className="mt-[38px] flex flex-col gap-8 md:gap-[58px]">
          <div className="flex flex-col gap-3 md:gap-0 md:flex-row items-center justify-between">
            <div className="flex gap-3 md:gap-[50px] lg:gap-[76px] text-bodyGray font-montserrat font-semibold text-sm leading-[28px]">
              <Link href={"#products"}>Products</Link>
              <Link href={"#faq"}>FAQ</Link>
              <Link href={"#pricing"}>Pricing</Link>
              <Link href={"https://t.me/CoreProxyio"}>Support</Link>
            </div>
            <div className="flex gap-7 lg:gap-10">
              <Link href={"https://discord.gg/WF2RGkau2j"}>
                <DiscordIcon />
              </Link>
              <Link href={"https://t.me/CoreProxyio"}>
                <TelegramIcon />
              </Link>
            </div>
          </div>
          <div className="text-transparent bg-background400 h-[1px] w-full">
            -
          </div>
          <div className="flex flex-col lg:flex-row justify-between items-center gap-4 md:gap-0">
            <p className="font-montserrat font-semibold text-bodyGray opacity-[75%] text-[10px] md:text-xs lg:text-sm leading-3 md:leading-[28px]">
              © 2025 CoreProxy. All rights reserved.
            </p>
            <Image src={FullLogo} width={187} quality={95} alt="CoreProxy" />
            <div className="flex gap-[6px] md:gap-4 lg:gap-8">
              <p className="font-montserrat font-semibold text-bodyGray opacity-[75%] text-[10px] md:text-xs lg:text-sm leading-3 md:leading-[28px]"></p>
              <Link href={"/privacy-policy"}>
                <p className="font-montserrat font-semibold text-bodyGray opacity-[75%] text-[10px] md:text-xs lg:text-sm leading-3 md:leading-[28px]">
                  Privacy Policy
                </p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
