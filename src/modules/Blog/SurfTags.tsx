import { cn } from "@/utils/cn";
import Link from "next/link";
import ArrowRightIcon from "public/img/blog/arrow-small-right.svg";

const tagLinks = [
  { name: "Proxies and Business", href: "" },
  { name: "Proxy 101", href: "" },
  { name: "Integrations", href: "" },
  { name: "Data Scraping", href: "" },
  { name: "Tutorials", href: "" },
];

const SurfTags = ({ className }: { className?: string }) => {
  return (
    <div className={cn("max-w-[547px] mx-auto", className)}>
      <p className="text-white font-semibold text-lg md:text-xl leading-10 text-center">
        Surfing on Tags
      </p>

      <div className="mt-10 flex flex-wrap gap-6 items-center justify-center">
        {tagLinks.map((tag) => (
          <Link
            href={tag.href}
            className={cn(
              "border border-white rounded-xl p-2.5 bg-background400",
              "flex items-center gap-2.5"
            )}
            key={tag.name}
          >
            <p className="text-sm md:text-base leading-8 text-white">
              {tag.name}
            </p>
            <ArrowRightIcon />
          </Link>
        ))}
      </div>
    </div>
  );
};
export default SurfTags;
