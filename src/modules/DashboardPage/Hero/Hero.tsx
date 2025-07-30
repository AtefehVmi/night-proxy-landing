import Button from "@/components/Button/Button";
import React from "react";

interface HeroProps {
  className?: string;
}

const Hero: React.FC<HeroProps> = ({ className }) => {
  return (
    <div
      className={`${className} relative flex flex-col items-center justify-center`}
    >
      <div className="flex flex-col items-center">
        <div className="flex flex-col items-center justify-center">
          <h1
            className="text-white text-center text-2xl md:text-4xl lg:text-5xl leading-10 md:leading-[80px] font-bold font-montserrat"
            style={{
              textShadow:
                "0 0 4px rgba(255, 255, 255, 0.8), 0 0 5px rgba(255, 255, 255, 0.6), 0 0 7px rgba(255, 255, 255, 0.4)",
            }}
          >
            Crawl the Internet Without Restrictions
          </h1>

          <p
            style={{
              textShadow:
                "0 0 4px rgba(255, 255, 255, 0.8), 0 0 5px rgba(255, 255, 255, 0.6), 0 0 7px rgba(255, 255, 255, 0.4)",
            }}
            className="text-base md:text-2xl lg:text-[32px] text-center bg-gradient-to-tr from-primary via-white to-white bg-clip-text leading-normal md:leading-[64px] font-semibold font-montserrat glow text-transparent"
          >
            With Highest Speeds, All Over the Globe
          </p>
        </div>
        <p className="font-montserrat text-xs text-center md:text-base lg:text-lg leading-5 md:leading-[36px] font-light text-heroText mt-4">
          With the most affordable prices, and competitive quality
        </p>
      </div>
      <Button variant="primary" className={"mt-7"}>
        Get Started Now
      </Button>
    </div>
  );
};

export default Hero;
