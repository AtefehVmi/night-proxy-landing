"use client";

import FirstBlogImage from "public/img/blog/blog-shield.png";
import SecondBlogImage from "public/img/blog/blog-cart.png";
import ThirdBlogImage from "public/img/blog/blog-lock.png";
import UserImage from "public/img/blog/user.png";
import BlogPost from "./BlogPost";
import { cn } from "@/utils/cn";
import Pagination from "@/components/Pagination/Pagination";
import { useSearchParams } from "next/navigation";

const posts: any[] = [];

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
