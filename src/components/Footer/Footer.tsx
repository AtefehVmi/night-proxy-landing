import React from "react";
import InputFiled from "../InputFiled/InputFiled";
import Image from "next/image";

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
          <div className="flex justify-between items-center px-9 py-16">
            <p className="text-white font-montserrat font-semibold text-2xl leading-[48px]">
              Subscribe Newsletters
            </p>

            <InputFiled
              placeholder={"Enter your email"}
              buttonText={"Subscribe Now"}
            />
          </div>
        </div>
        <div className="mt-[38px] flex flex-col gap-[58px]">
          <div className="flex items-center justify-between">
            <div className="flex gap-[76px]">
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
            <div className="flex gap-10">
              <Image src={Facebook} alt="facebook" />
              <Image src={Twitter} alt="twitter" />
              <Image src={Vimeo} alt="vimeo" />
              <Image src={Youtube} alt="youtube" />
            </div>
          </div>
          <div className="text-transparent bg-background400 h-[1px] w-full">
            -
          </div>
          <div className="flex justify-between items-center">
            <p className="font-montserrat font-semibold text-bodyGray opacity-[75%] text-sm leading-[28px]">
              © 2019 Lift Media. All rights reserved.
            </p>
            <Image src={Logo} alt="logo" />
            <div className="flex gap-8">
              <p className="font-montserrat font-semibold text-bodyGray opacity-[75%] text-sm leading-[28px]">
                Terms of Service
              </p>
              <p className="font-montserrat font-semibold text-bodyGray opacity-[75%] text-sm leading-[28px]">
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
