import Button from "@/components/Button/Button";
import { cn } from "@/utils/cn";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import React from "react";

type HeroProps = {
  title: string;
  heading: string;
  desc: string;
  href: string;
  image: StaticImageData;
  className?: string;
};

const Hero: React.FC<HeroProps> = ({
  title,
  heading,
  desc,
  image,
  href,
  className,
}) => {
  return (
    <div className={cn("max-w-full mx-auto", className)}>
      <div className="flex flex-col md:flex-row justify-between items-center max-w-[1320px] mx-auto px-6 lg:px-0">
        <div className="w-full lg:w-1/2">
          <h1
            className="text-2xl md:text-4xl lg:text-5xl leading-10 md:leading-[80px] font-bold text-white"
            style={{
              textShadow:
                "0 0 2px rgba(255, 255, 255, 0.8), 0 0 4px rgba(255, 255, 255, 0.6), 0 0 6px rgba(255, 255, 255, 0.4)",
            }}
          >
            {title}
          </h1>

          <p
            style={{
              textShadow:
                "0 0 2px rgba(200, 208, 237, 0.8), 0 0 5px rgba(255, 255, 255, 0.6), 0 0 7px rgba(255, 255, 255, 0.4)",
            }}
            className={cn(
              "pt-2",
              "text-base md:text-2xl lg:text-[32px] leading-normal md:leading-[45px] font-semibold font-montserrat",
              "bg-gradient-to-tr from-primary via-white to-white/50 bg-clip-text glow text-transparent"
            )}
          >
            {heading}
          </p>

          <p className="mt-4 font-montserrat text-xs md:text-base lg:text-lg leading-5 md:leading-[36px] font-light text-white/65">
            {desc}
          </p>

          <Link href={"https://dashboard.coreproxy.io"} className="flex w-fit">
            <Button className="mt-30" variant="primary">
              Get Started Now
            </Button>
          </Link>
        </div>

        <div className="md:mx-32 mt-5 md:mt-0">
          <Image quality={100} priority src={image} alt="" />
        </div>
      </div>
    </div>
  );
};
export default Hero;
