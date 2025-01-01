import Image from "next/image";
import logo from "../../../public/img/logo/logo.svg";
import Button from "../Button/Button";
import React from "react";

interface NavbarProps {
  className?: string;
}

const navbarItems = ["Products", "Pricing", "Blog", "FAQ"];

const Navbar: React.FC<NavbarProps> = ({ className }) => {
  return (
    <div
      className={`${className} flex items-center justify-around py-8 border-b-[1px] border-headerBorder`}
    >
      <div className="cursor-pointer">
        <Image src={logo} alt="coreProxy" />
      </div>

      <ul className="text-bodyGray flex gap-8 font-normal text-base leading-8 font-montserrat">
        {navbarItems.map((item, index) => (
          <li key={index} className="cursor-pointer">
            {item}
          </li>
        ))}
      </ul>

      <div className="flex gap-1">
        <Button variant="tertiary">Login</Button>
        <Button variant="primary">Buy Now</Button>
      </div>
    </div>
  );
};

export default Navbar;
