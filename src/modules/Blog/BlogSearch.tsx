"use client";

import InputFiled from "@/components/InputFiled/InputFiled";
import { cn } from "@/utils/cn";
import { useRouter } from "next/router";
import { useState } from "react";

const BlogSearch = ({ className }: { className?: string }) => {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const handleKeyDown = (event: any) => {
    if (event.key === "Enter") {
      router.push({
        pathname: "/blog/articles",
        query: { ...router.query, search: search },
      });
    }
  };

  return (
    <div className={cn("max-w-[998px] w-full mx-auto", className)}>
      <h1
        className="text-2xl md:text-4xl lg:text-5xl leading-10 md:leading-[80px] font-bold text-white text-center"
        style={{
          textShadow:
            "0 0 2px rgba(255, 255, 255, 0.8), 0 0 4px rgba(255, 255, 255, 0.6), 0 0 6px rgba(255, 255, 255, 0.4)",
        }}
      >
        Resources and insights
      </h1>
      <p className="text-lg leading-9 text-white text-center mt-2">
        The latest industry news, interviews, technologies, and resources.
      </p>

      <div className="mt-12 flex items-center justify-center">
        <InputFiled
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search"
          onKeyDown={handleKeyDown}
        />
      </div>
    </div>
  );
};
export default BlogSearch;
