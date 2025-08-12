import { BlogPostType } from "@/constants/type";
import BlogPost from "./BlogPost";
import { cn } from "@/utils/cn";

const posts: any = [];

const RelatedArticles = ({ className }: { className?: string }) => {
  if (!posts || posts.length === 0) {
    return null;
  }

  return (
    <div className={cn("max-w-[1320px] mx-auto", className)}>
      <p className="text-white font-semibold text-2xl leading-10">
        Related Articles
      </p>

      <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {posts.map((post: BlogPostType, slug: number) => (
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
