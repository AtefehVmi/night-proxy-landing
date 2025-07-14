import { cn } from "@/utils/cn";
import UserImage from "public/img/blog/user.png";
import ClockIcon from "public/img/blog/clock-three.svg";
import CalendarIcon from "public/img/blog/daily-calendar.svg";
import Image from "next/image";
import BlogImage from "public/img/blog/big-lock-image.jpg";

const BlogDetails = ({ className }: { className?: string }) => {
  return (
    <div className={cn("max-w-[1320px] mx-auto", className)}>
      <h1 className="text-white font-bold text-40">
        Sneaker proxies: 5 main benefits you need to know about
      </h1>
      <div className="mt-2.5 flex items-center gap-12">
        <div className="flex items-center gap-2">
          <Image src={UserImage} alt="" />

          <div className="flex items-center gap-2">
            <p className="text-bodyGray text-sm leading-7">BY :</p>
            <p className="text-white text-base leading-8">Jennifer R.</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <ClockIcon />
          <p className="text-white text-base leading-8">20 min read</p>
        </div>

        <div className="flex gap-2">
          <CalendarIcon />
          <p className="text-white text-base leading-8">2024/12/24</p>
        </div>
      </div>

      <Image
        quality={100}
        priority
        src={BlogImage}
        alt=""
        className="mt-10 rounded-3xl"
      />
    </div>
  );
};
export default BlogDetails;
