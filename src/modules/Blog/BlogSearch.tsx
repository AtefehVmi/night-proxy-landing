import InputFiled from "@/components/InputFiled/InputFiled";
import { cn } from "@/utils/cn";

const BlogSearch = ({ className }: { className?: string }) => {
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
        <InputFiled placeholder="Search" />
      </div>
    </div>
  );
};
export default BlogSearch;
