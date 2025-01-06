import React from "react";
import Card from "./Card";
import Image from "next/image";

import FullStar from "../../../public/img/yellowStar.svg?url";
import EmptyStar from "../../../public/img/emptyStar.svg?url";

export interface ProxyCardsProps {
  image?: React.ReactElement<{ className?: string }>;
  title?: string;
  children?: React.ReactNode;
  star?: number;
}

const ProxyCard: React.FC<ProxyCardsProps> = (props) => {
  const { image, title, children, star = 0 } = props;

  const totalStars = 5;
  const fullStars = Array(star).fill(1);
  const emptyStars = Array(totalStars - star).fill(1);
  return (
    <Card>
      <header className="flex items-center justify-start gap-3">
        {image && (
          <div className="flex items-center justify-center rounded-full">
            {React.cloneElement(image)}
          </div>
        )}
        <div className="flex flex-col justify-center py-[3px] gap-[2px]">
          <p className="text-white font-semibold font-montserrat text-xs md:text-sm lg:text-base leading-6 lg:leading-[32px]">
            {title}
          </p>
          <div className="flex gap-1 py-1">
            {/* Full stars */}
            {fullStars.map((_, index) => (
              <Image key={`full-${index}`} src={FullStar} alt="fullstar" />
            ))}

            {/* Empty stars */}
            {emptyStars.map((_, index) => (
              <Image key={`empty-${index}`} src={EmptyStar} alt="emptystar" />
            ))}
          </div>
        </div>
      </header>
      <main className="mt-2 font-montserrat text-bodyGray font-normal text-[10px] md:text-xs lg:text-sm leading-5 lg:leading-[28px]">
        {children}
      </main>
    </Card>
  );
};

export default ProxyCard;
