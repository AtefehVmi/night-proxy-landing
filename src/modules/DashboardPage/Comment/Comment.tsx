import CommentCard from "./CommentCard";
import Profile1 from "../../../public/img/Ellipse1.svg?url";
import Profile2 from "../../../public/img/Ellipse2.svg?url";
import Profile3 from "../../../public/img/Ellipse3.svg?url";
import Profile4 from "../../../public/img/Ellipse4.svg?url";
import Image from "next/image";
import React from "react";

interface CommentProps {
  className?: string;
}

const Comment: React.FC<CommentProps> = ({ className }) => {
  return (
    <div className={`${className}`}>
      <div className="flex flex-col items-center justify-center gap-4 md:mx-[295px]">
        <p className="text-white font-montserrat font-semibold text-sm md:text-[25px] lg:text-[32px] leading-10 md:leading-[64px] whitespace-nowrap">
          Reviews from our customers
        </p>
        <p className="font-montserrat text-bodyGray font-normal whitespace-nowrap text-xs md:text-sm lg:text-base leading-[32px]">
          Choose your suitable plan and start your journey
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center mt-8 md:mt-[63px] gap-3 lg:gap-6">
        <CommentCard
          title="Maxime.D_122"
          image={<Image src={Profile1} alt="profile" />}
          star={3}
        >
          Stage 2 has begun! 300 unique dolls Every doll needs an owner.
        </CommentCard>
        <CommentCard
          title="Maxime.D_122"
          image={<Image src={Profile2} alt="profile" />}
          star={3}
        >
          Stage 2 has begun! 300 unique dolls Every doll needs an owner.
        </CommentCard>
        <CommentCard
          title="Maxime.D_122"
          image={<Image src={Profile3} alt="profile" />}
          star={4}
        >
          Stage 2 has begun! 300 unique dolls Every doll needs an owner.
        </CommentCard>
        <CommentCard
          title="Maxime.D_122"
          image={<Image src={Profile4} alt="profile" />}
          star={5}
        >
          Stage 2 has begun! 300 unique dolls Every doll needs an owner.
        </CommentCard>
      </div>

      <div className="md:flex hidden gap-[5px] mt-10 items-center justify-center">
        <span className="w-2 h-2 text-transparent bg-background400 rounded-full">
          .
        </span>
        <span className="w-2 h-2 text-transparent bg-background400 rounded-full">
          .
        </span>
        <span className="w-2 h-2 text-transparent bg-background400 rounded-full">
          .
        </span>
        <span className="w-2 h-2 text-transparent bg-background400 rounded-full">
          .
        </span>
        <span className="w-2 h-2 text-transparent bg-background200 rounded-full">
          .
        </span>
      </div>
    </div>
  );
};

export default Comment;
