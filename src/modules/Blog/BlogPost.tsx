import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import React from "react";

type Props = {
  image: StaticImageData;
  tag: string;
  title: string;
  desc: string;
  author: string;
  date: string;
  userImage: StaticImageData;
  slug: string;
};

const BlogPost: React.FC<Props> = ({
  image,
  tag,
  title,
  desc,
  author,
  date,
  userImage,
  slug,
}) => {
  return (
    <Link
      href={`/blogs/${slug}`}
      className="bg-background500 rounded-3xl p-5 flex flex-col"
    >
      <Image
        className="w-full h-auto"
        quality={100}
        priority
        src={image}
        alt=""
      />

      <p className="mt-6 rounded-xl p-2.5 bg-background400 w-fit text-white text-xs leading-6">
        {tag}
      </p>

      <p className="mt-2.5 text-base md:text-xl leading-10 text-white font-semibold">
        {title}
      </p>

      <p className="text-xs md:text-sm leading-7 text-bodyGray grow">{desc}</p>
      <div className="mt-7 flex items-center gap-2">
        <Image src={userImage} alt="" />

        <div>
          <div className="flex items-center gap-2">
            <p className="text-xs md:text-sm leading-7 text-bodyGray">BY :</p>
            <p className="text-white text-sm md:text-base leading-8">
              {author}
            </p>
          </div>
          <p className="text-white text-xs md:text-sm leading-7">{date}</p>
        </div>
      </div>
    </Link>
  );
};
export default BlogPost;
