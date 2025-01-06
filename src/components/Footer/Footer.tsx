import React from "react";
import InputFiled from "../InputFiled/InputFiled";

import Facebook from "../../../public/img/facebook-black.svg";
import Twitter from "../../../public/img/twitter-black.svg";
import Vimeo from "../../../public/img/vimeo-black.svg";
import Youtube from "../../../public/img/youtube-black.svg";
import Logo from "../../../public/img/logo/logo.svg";

interface FooterProps {
  className?: string;
}

const Footer: React.FC<FooterProps> = ({ className }) => {
  return (
    <footer className={`${className}`}>
      <div>
        <div className="rounded-[10px] bg-background1 border-[1px] border-borderColor10">
          <div className="flex flex-col md:flex-row justify-between gap-4 md:gap-0 items-center px-4 lg:px-9 py-8 lg:py-16">
            <p className="text-white font-montserrat whitespace-nowrap font-semibold text-sm md:text-lg lg:text-2xl leading-7 md:leading-[48px]">
              Subscribe Newsletters
            </p>

            <InputFiled
              placeholder={"Enter your email"}
              buttonText={"Subscribe Now"}
            />
          </div>
        </div>

        <div className="mt-[38px] flex flex-col gap-8 md:gap-[58px]">
          <div className="flex flex-col gap-3 md:gap-0 md:flex-row items-center justify-between">
            <div className="flex gap-3 md:gap-[50px] lg:gap-[76px]">
              <p className="text-bodyGray font-montserrat font-semibold text-sm leading-[28px]">
                Products
              </p>
              <p className="text-bodyGray font-montserrat font-semibold text-sm leading-[28px]">
                FAQ
              </p>
              <p className="text-bodyGray font-montserrat font-semibold text-sm leading-[28px]">
                Pricing
              </p>
              <p className="text-bodyGray font-montserrat font-semibold text-sm leading-[28px]">
                Blog
              </p>
            </div>
            <div className="flex gap-7 lg:gap-10">
              <Facebook />
              <Twitter />
              <Vimeo />
              <Youtube />
            </div>
          </div>
          <div className="text-transparent bg-background400 h-[1px] w-full">
            -
          </div>
          <div className="flex justify-between items-center gap-4 md:gap-0">
            <p className="font-montserrat font-semibold text-bodyGray opacity-[75%] text-[10px] md:text-xs lg:text-sm leading-3 md:leading-[28px]">
              © 2019 Lift Media. All rights reserved.
            </p>
            <Logo />
            <div className="flex gap-[6px] md:gap-4 lg:gap-8">
              <p className="font-montserrat font-semibold text-bodyGray opacity-[75%] text-[10px] md:text-xs lg:text-sm leading-3 md:leading-[28px]">
                Terms of Service
              </p>
              <p className="font-montserrat font-semibold text-bodyGray opacity-[75%] text-[10px] md:text-xs lg:text-sm leading-3 md:leading-[28px]">
                Privacy Policy
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
