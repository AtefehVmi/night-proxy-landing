import { cn } from "@/utils/cn";
import Image from "next/image";
import HackcheckImage from "public/img/blog/newest-blog.png";
import UserImage from "public/img/blog/user.png";

const NewestBlog = ({ className }: { className?: string }) => {
  return (
    <div className={cn("max-w-[1320px] mx-auto", className)}>
      <div className="flex flex-col lg:flex-row items-center gap-7">
        <Image
          className="flex-1"
          quality={100}
          priority
          src={HackcheckImage}
          alt=""
        />

        <div className="flex-1">
          <div className="bg-white/30 rounded-xl p-2.5 text-white text-xs leading-6 w-fit">
            the newest
          </div>

          <p className="mt-2.5 text-white font-semibold text-base md:text-xl lg:text-32">
            Sneaker proxies: 5 main benefits you need to know about
          </p>
          <p className="text-bodyGray text-sm md:text-base leading-8">
            Brand sneaker shoes are valuable because they are limited and give
            you the feeling of uniqueness. However, this very quality makes them
            so hard to...
          </p>
          <div className="flex items-center gap-2 mt-4">
            <Image src={UserImage} alt="" />
            <div>
              <div className="flex items-center gap-2">
                <p className="text-bodyGray text-xs md:text-sm leading-7">
                  BY :
                </p>
                <p className="text-white text-sm md:text-base leading-8">
                   Jennifer R.
                </p>
              </div>
              <p className="text-white text-sm md:text-base leading-8">
                Just now
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewestBlog;
