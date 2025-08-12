import { cn } from "@/utils/cn";
import ClockIcon from "public/img/blog/clock-three.svg";
import CalendarIcon from "public/img/blog/daily-calendar.svg";
import Image from "next/image";
import HyperlinkIcon from "public/img/blog/hyperlink.svg";
import TelegramIcon from "public/img/blog/telegram.svg";
import TwitterIcon from "public/img/blog/twitter.svg";
import LinkedInIcon from "public/img/blog/likedin.svg";
import RedditIcon from "public/img/blog/reddit.svg";
import Link from "next/link";
import { BlogPostType } from "@/constants/type";

const shareItems = [
  { image: HyperlinkIcon, href: "" },
  { image: TelegramIcon, href: "" },
  { image: TwitterIcon, href: "" },
  { image: LinkedInIcon, href: "" },
  { image: RedditIcon, href: "" },
];

const categories: any = [];

const recentPosts: any = [];

const tagLinks: any = [];

const BlogDetails = ({
  className,
  blog,
}: {
  className?: string;
  blog?: BlogPostType;
}) => {
  if (!blog || Object.keys(blog).length === 0) return null;

  return (
    <div className={cn("max-w-[1320px] mx-auto", className)}>
      <h1 className="text-white font-bold text-32 md:text-40">{blog?.title}</h1>
      <div className="mt-2.5 flex items-center gap-12">
        <div className="flex items-center gap-2">
          <Image src={blog?.userImage} alt="" />

          <div className="flex items-center gap-2">
            <p className="text-bodyGray text-sm leading-7">BY :</p>
            <p className="text-white text-base leading-8">{blog.author}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <ClockIcon />
          <p className="text-white text-base leading-8">{blog.time}</p>
        </div>

        <div className="flex gap-2">
          <CalendarIcon />
          <p className="text-white text-base leading-8">{blog.date}</p>
        </div>
      </div>

      <Image
        quality={100}
        priority
        src={blog.image}
        alt=""
        className="mt-10 rounded-3xl"
      />

      <div className="grid md:grid-cols-12 gap-6 mt-16">
        <div className="col-span-9 flex flex-col gap-[18px]">
          <div className="flex flex-col">
            <div className="md:pr-[30px] flex flex-col gap-16">
              {blog.articles.map((article, index) => (
                <div key={index}>
                  <p className="text-white font-semibold text-2xl md:text-32">
                    {article.title}
                  </p>
                  <p className="mt-4 text-base leading-8 text-white">
                    {article.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-[18px] bg-background1 rounded-xl flex items-center justify-between w-full px-6">
              <p className="py-2.5 text-bodyGray text-base leading-8">Share:</p>
              <div className="flex items-center gap-4">
                {shareItems.map((item, index) => (
                  <Link href={item.href} key={index}>
                    <item.image className="text-bodyGray hover:text-white" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-3">
          <div>
            <p className="text-white text-xl leading-10 font-semibold">
              Category
            </p>
            <ul className="mt-5 flex flex-col gap-4 list-disc list-inside text-bodyGray">
              {categories.map((category: any) => (
                <li key={category.name}>
                  {category.name} ({category.number})
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12">
            <p className="text-white font-semibold text-xl leading-10">
              Recent Post
            </p>

            <div className="flex flex-col gap-3 overflow-hidden mt-5">
              {recentPosts.map((post: any, index: number) => (
                <Link
                  href={`/blogs/${post.slug}`}
                  key={index}
                  className="flex items-center gap-3"
                >
                  <Image
                    quality={100}
                    src={post.image}
                    alt=""
                    width={64}
                    height={64}
                    className="h-16 w-16 object-cover rounded-xl"
                  />

                  <div>
                    <p className="text-bodyGray text-sm leading-7">
                      {post.date}
                    </p>
                    <p className="text-base text-white leading-8 whitespace-nowrap">
                      {post.title}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-12">
            <p className="text-white font-semibold text-xl leading-10">
              Popular Tags
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-5">
              {tagLinks.map((tag: any) => (
                <div
                  key={tag.name}
                  className="border border-white/65 bg-background400 rounded-xl p-2.5"
                >
                  <p className="text-white text-xs leading-6">{tag.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default BlogDetails;
