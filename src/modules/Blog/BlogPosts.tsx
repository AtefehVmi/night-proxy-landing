"use client";

import FirstBlogImage from "public/img/blog/blog-shield.png";
import SecondBlogImage from "public/img/blog/blog-cart.png";
import ThirdBlogImage from "public/img/blog/blog-lock.png";
import UserImage from "public/img/blog/user.png";
import BlogPost from "./BlogPost";
import { cn } from "@/utils/cn";
import Pagination from "@/components/Pagination/Pagination";
import { useSearchParams } from "next/navigation";

const posts = [
  {
    title: "Finding the Best Browser for 2025",
    desc: "Modern browsers go beyond simply loading websites. They also prioritize privacy, speed, and customization. In this article, we will examine what distinguishes the top browsers.",
    image: FirstBlogImage,
    userImage: UserImage,
    tag: "the newest",
    date: "Just now",
    author: " Jennifer R.",
    slug: "0",
  },
  {
    title: "Configuring DataImpulse proxies in C# and .NET",
    desc: "Every online activity leaves a trace behind; sometimes, it may endanger your safety or prevent you from scraping the web. Proxies help you get under...",
    image: SecondBlogImage,
    userImage: UserImage,
    tag: "the newest",
    date: "Just now",
    author: " Jennifer R.",
    slug: "1",
  },
  {
    title: "Finding the Best Browser for 2025",
    desc: "Modern browsers go beyond simply loading websites. They also prioritize privacy, speed, and customization. In this article, we will examine what distinguishes the top browsers.",
    image: ThirdBlogImage,
    userImage: UserImage,
    tag: "the newest",
    date: "Just now",
    author: " Jennifer R.",
    slug: "2",
  },
  {
    title: "Finding the Best Browser for 2025",
    desc: "Modern browsers go beyond simply loading websites. They also prioritize privacy, speed, and customization. In this article, we will examine what distinguishes the top browsers.",
    image: FirstBlogImage,
    userImage: UserImage,
    tag: "the newest",
    date: "Just now",
    author: " Jennifer R.",
    slug: "3",
  },
  {
    title: "Configuring DataImpulse proxies in C# and .NET",
    desc: "Every online activity leaves a trace behind; sometimes, it may endanger your safety or prevent you from scraping the web. Proxies help you get under...",
    image: SecondBlogImage,
    userImage: UserImage,
    tag: "the newest",
    date: "Just now",
    author: " Jennifer R.",
    slug: "4",
  },
  {
    title: "Finding the Best Browser for 2025",
    desc: "Modern browsers go beyond simply loading websites. They also prioritize privacy, speed, and customization. In this article, we will examine what distinguishes the top browsers.",
    image: ThirdBlogImage,
    userImage: UserImage,
    tag: "the newest",
    date: "Just now",
    author: " Jennifer R.",
    slug: "5",
  },
  {
    title: "Finding the Best Browser for 2025",
    desc: "Modern browsers go beyond simply loading websites. They also prioritize privacy, speed, and customization. In this article, we will examine what distinguishes the top browsers.",
    image: FirstBlogImage,
    userImage: UserImage,
    tag: "the newest",
    date: "Just now",
    author: " Jennifer R.",
    slug: "6",
  },
  {
    title: "Configuring DataImpulse proxies in C# and .NET",
    desc: "Every online activity leaves a trace behind; sometimes, it may endanger your safety or prevent you from scraping the web. Proxies help you get under...",
    image: SecondBlogImage,
    userImage: UserImage,
    tag: "the newest",
    date: "Just now",
    author: " Jennifer R.",
    slug: "7",
  },
  {
    title: "Finding the Best Browser for 2025",
    desc: "Modern browsers go beyond simply loading websites. They also prioritize privacy, speed, and customization. In this article, we will examine what distinguishes the top browsers.",
    image: ThirdBlogImage,
    userImage: UserImage,
    tag: "the newest",
    date: "Just now",
    author: " Jennifer R.",
    slug: "8",
  },
];

const BlogPosts = ({ className }: { className?: string }) => {
  const params = useSearchParams();

  const limit = parseInt(params.get("limit") || "9", 10);
  const offset = parseInt(params.get("offset") || "0", 10);

  const paginatedPosts = posts.slice(offset, offset + limit);

  return (
    <div className={cn("max-w-[1320px] mx-auto", className)}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginatedPosts.map((post, index) => (
          <BlogPost
            slug={post.slug}
            key={index}
            title={post.title}
            desc={post.desc}
            date={post.date}
            image={post.image}
            userImage={post.userImage}
            author={post.author}
            tag={post.tag}
          />
        ))}
      </div>

      <div className="mt-20">
        <Pagination
          limit={limit}
          offset={offset}
          totalCount={posts.length}
          isDataAvailable={offset + limit < posts.length}
        />
      </div>
    </div>
  );
};
export default BlogPosts;
