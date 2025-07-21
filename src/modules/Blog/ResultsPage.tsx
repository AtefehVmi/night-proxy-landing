"use client";

import InputFiled from "@/components/InputFiled/InputFiled";
import { cn } from "@/utils/cn";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import FirstBlogImage from "public/img/blog/blog-shield.png";
import SecondBlogImage from "public/img/blog/blog-cart.png";
import ThirdBlogImage from "public/img/blog/blog-lock.png";
import UserImage from "public/img/blog/user.png";
import BlogPost from "./BlogPost";
import Pagination from "@/components/Pagination/Pagination";

const posts = [
  {
    title: "Finding the Best Browser for 2025",
    desc: "Modern browsers go beyond simply loading websites. They also prioritize privacy, speed, and customization. In this article, we will examine what distinguishes the top browsers.",
    image: FirstBlogImage,
    userImage: UserImage,
    tag: "Updates",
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

const categories = [
  "All Categories",
  "News",
  "Updates",
  "How to",
  "Comparisons",
];

const ResultsPage = ({ className }: { className?: string }) => {
  const router = useRouter();
  const params = useSearchParams();

  const [search, setSearch] = useState("");

  const searchQuery = (router.query.search as string) || "";
  const categoryQuery = (params.get("category") as string) || "All Categories";

  const limit = parseInt(params.get("limit") || "6", 10);
  const offset = parseInt(params.get("offset") || "0", 10);

  const filteredPosts = posts.filter((post) => {
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      post.title.toLowerCase().includes(query) ||
      post.desc.toLowerCase().includes(query);
    const matchesCategory =
      categoryQuery === "All Categories" ||
      post.tag.toLowerCase() === categoryQuery.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  const paginatedPosts = filteredPosts.slice(offset, offset + limit);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      router.push({
        pathname: "/blogs/results",
        query: {
          ...router.query,
          search,
          category:
            categoryQuery !== "All Categories" ? categoryQuery : undefined,
          offset: 0,
        },
      });
    }
  };

  const handleCategoryClick = (category: string) => {
    router.push({
      pathname: "/blogs/results",
      query: {
        ...router.query,
        category: category !== "All Categories" ? category : undefined,
        search: searchQuery || undefined,
        offset: 0,
      },
    });
  };

  useEffect(() => {
    if (searchQuery) {
      setSearch(searchQuery);
    }
  }, [searchQuery]);

  return (
    <div className={cn(className, "max-w-[1320px] mx-auto")}>
      <div className="max-w-[650px] mx-auto">
        <InputFiled
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search"
          onKeyDown={handleKeyDown}
        />

        <div className="mt-7 flex flex-col md:flex-row md:items-center justify-between">
          <div className="flex items-center gap-2">
            <p className="text-bodyGray text-sm leading-7">
              Showing result for:
            </p>
            <p className="text-2xl leading-10 font-semibold text-primary">
              {searchQuery}
            </p>
          </div>

          <p className="text-bodyGray text-base leading-8">
            {filteredPosts.length} blog post
            {filteredPosts.length !== 1 ? "s" : ""} found
          </p>
        </div>
      </div>

      <div className="mt-7 flex flex-wrap whitespace-nowrap items-center gap-6 max-w-fit mx-auto">
        {categories.map((category) => {
          const isActive = category === categoryQuery;

          return (
            <button
              key={category}
              onClick={() => handleCategoryClick(category)}
              className={cn(
                "rounded-2xl py-2.5 px-6 transition-colors",
                isActive
                  ? "bg-primary text-white"
                  : "bg-background500 text-white"
              )}
            >
              <p className="font-semibold text-sm md:text-lg leading-9">
                {category}
              </p>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-[100px]">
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
          totalCount={filteredPosts.length}
          isDataAvailable={offset + limit < filteredPosts.length}
        />
      </div>
    </div>
  );
};

export default ResultsPage;
