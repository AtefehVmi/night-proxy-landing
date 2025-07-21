import FirstBlogImage from "public/img/blog/blog-shield.png";
import SecondBlogImage from "public/img/blog/blog-cart.png";
import ThirdBlogImage from "public/img/blog/blog-lock.png";
import UserImage from "public/img/blog/user.png";
import BlogPost from "./BlogPost";
import { cn } from "@/utils/cn";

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
];

const RelatedArticles = ({ className }: { className?: string }) => {
  return (
    <div className={cn("max-w-[1320px] mx-auto", className)}>
      <p className="text-white font-semibold text-2xl leading-10">
        Related Articles
      </p>

      <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {posts.map((post, slug) => (
          <BlogPost
            key={slug}
            slug={post.slug}
            author={post.author}
            date={post.date}
            title={post.title}
            desc={post.desc}
            image={post.image}
            userImage={post.userImage}
            tag={post.tag}
          />
        ))}
      </div>
    </div>
  );
};
export default RelatedArticles;
