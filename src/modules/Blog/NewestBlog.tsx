import { cn } from "@/utils/cn";
import Image from "next/image";

type Props = {
  blog?: any;
  className?: string;
};

const blog: any = {};

const NewestBlog = ({ className }: Props) => {
  if (!blog || Object.keys(blog).length === 0) return null;

  return (
    <div className={cn("max-w-[1320px] mx-auto", className)}>
      <div className="flex flex-col lg:flex-row items-center gap-7">
        <Image
          className="flex-1"
          quality={100}
          priority
          src={blog.image}
          alt=""
        />

        <div className="flex-1">
          <div className="bg-white/30 rounded-xl p-2.5 text-white text-xs leading-6 w-fit">
            the newest
          </div>

          <p className="mt-2.5 text-white font-semibold text-base md:text-xl lg:text-32">
            {blog.title}
          </p>
          <p className="text-bodyGray text-sm md:text-base leading-8">
            {blog.desc}
          </p>
          <div className="flex items-center gap-2 mt-4">
            <Image src={blog.authorImage} alt="" />
            <div>
              <div className="flex items-center gap-2">
                <p className="text-bodyGray text-xs md:text-sm leading-7">
                  BY :
                </p>
                <p className="text-white text-sm md:text-base leading-8">
                   {blog.author}
                </p>
              </div>
              <p className="text-white text-sm md:text-base leading-8">
                {blog.date}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewestBlog;
