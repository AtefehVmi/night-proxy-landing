import { StaticImageData } from "next/image";

export interface BlogPostType {
  slug: string;
  title: string;
  desc: string;
  date: string;
  image: StaticImageData;
  userImage: StaticImageData;
  author: string;
  tag: string;
  time: string;
  articles: { title: string; desc: string }[];
}
