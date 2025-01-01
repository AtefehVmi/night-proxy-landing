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
          <h1 className="text-white text-5xl leading-[80px] font-bold font-montserrat">
            Surf the Internet Without Limits
          </h1>
          <h2 className="text-[32px] leading-[64px] font-semibold font-montserrat text-white">
            Unblock Websites, Secure Your Identity
          </h2>
        </div>
        <p className="font-montserrat text-lg leading-[36px] font-light text-heroText mt-4">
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
