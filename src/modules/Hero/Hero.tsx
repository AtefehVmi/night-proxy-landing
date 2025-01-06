import React from "react";
import Button from "../../components/Button/Button";

interface HeroProps {
  className?: string;
}

const Hero: React.FC<HeroProps> = ({ className }) => {
  return (
    <div className={`${className} flex flex-col items-center justify-center`}>
      <div className="flex flex-col items-center">
        <div className="flex flex-col items-center justify-center">
          <div className="flex items-center justify-center whitespace-nowrap">
            <span className="absolute text-textHero blur-md font-bold font-montserrat leading-10 md:leading-[80px] text-lg md:text-4xl lg:text-5xl">
              Surf the Internet Without Limits
            </span>
            <h1 className="relative text-white glow text-lg md:text-4xl lg:text-5xl leading-10 md:leading-[80px] font-bold font-montserrat">
              Surf the Internet Without Limits
            </h1>
          </div>
          <div className="flex items-center justify-center">
            <span className="absolute text-textHero blur-md font-semibold font-montserrat leading-10 md:leading-[64px] whitespace-nowrap text-[15px] md:text-2xl lg:text-[32px]">
              Unblock Websites, Secure Your Identity
            </span>
            <h2 className="text-base whitespace-nowrap md:text-2xl lg:text-[32px] bg-gradient-to-tr from-primary via-white to-white bg-clip-text leading-10 md:leading-[64px] font-semibold font-montserrat glow text-transparent">
              Unblock Websites, Secure Your Identity
            </h2>
          </div>
        </div>
        <p className="font-montserrat text-xs text-center md:text-base lg:text-lg leading-5 md:leading-[36px] font-light text-heroText mt-4">
          Focusing on freedom of browsing and identity protection
        </p>
      </div>
      <Button variant="primary" className={"mt-7"}>
        Get Started Now
      </Button>
    </div>
  );
};

export default Hero;
