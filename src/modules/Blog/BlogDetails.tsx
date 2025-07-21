import { cn } from "@/utils/cn";
import UserImage from "public/img/blog/user.png";
import ClockIcon from "public/img/blog/clock-three.svg";
import CalendarIcon from "public/img/blog/daily-calendar.svg";
import Image from "next/image";
import BlogImage from "public/img/blog/big-lock-image.jpg";
import HyperlinkIcon from "public/img/blog/hyperlink.svg";
import TelegramIcon from "public/img/blog/telegram.svg";
import TwitterIcon from "public/img/blog/twitter.svg";
import LinkedInIcon from "public/img/blog/likedin.svg";
import RedditIcon from "public/img/blog/reddit.svg";
import Link from "next/link";
import FirstBlogImage from "public/img/blog/blog-shield.png";
import SecondBlogImage from "public/img/blog/blog-cart.png";
import ThirdBlogImage from "public/img/blog/blog-lock.png";

const blogArticles = [
  {
    title: "What are sneaker proxies?",
    desc: "Sneaker proxies are IPs used with sneaker bots to make the latter look like ordinary customers and avoid detection and bans by anti-bot systems.Those things work this way: instead of manually checking the availability of target shoes, you use bots for that purpose – special pieces of software. Bots work way faster than humans, so you have a higher chance of spotting a wanted pair. Also, as you automate looking for shoes, you can track many websites simultaneously. However, companies know about that method, so they often put limitations or prohibit entirely using bots for any purpose. Manufacturers do this to prevent one person or company from buying all the shoes and reselling them at a higher price and to protect themselves from attacks. That’s why it’s not an option to use bots only – you need additional software to prevent you from getting on the bad side of anti-bot systems. You need proxies.Proxies act as a middleman between you and the target server. Your browser sends requests to proxies, which then forward them to the target server and relay responses back to you. In the process, your actual IP address stays hidden. If you implement proxy rotation, you use another IP for every request or change IP every set period. It’s hard for websites to figure out that you use bots or that you’re the one who sends all requests. With this, you get a bulk of advantages.",
  },
  {
    title: "What kind of proxies to choose",
    desc: "There goes one more important task – choosing the fitting type of proxies. Earlier, data center proxies were acceptable, as they were cheap, but now, as detection systems become sophisticated, they aren’t the first choice. Evidently, they are neatly organized and belong to huge data centers, so that looks suspicious, and you can receive a ban. Residential and mobile proxies, on the other hand, are addresses of real devices, so they are anonymous enough and quickly get past anti-bot software. Their only disadvantage is a relatively high price. The final choice depends on your particular use case. For example, mobile proxies will be the best choice if you shop at a mobile-specific platform. You can look at this and this article to see more detailed comparisons of all proxies and decide what type meets your needs.One more important task is to choose between sticky and rotating proxies. Here, the decision depends on the rules a particular platform implements. For example, as of now, many stores use a queue system, so you need sticky proxies that can hold on to the same IP for at least 10 minutes. Having both types available is the best.",
  },
  {
    title: "What kind of proxies to choose",
    desc: "There goes one more important task – choosing the fitting type of proxies. Earlier, data center proxies were acceptable, as they were cheap, but now, as detection systems become sophisticated, they aren’t the first choice. Evidently, they are neatly organized and belong to huge data centers, so that looks suspicious, and you can receive a ban. Residential and mobile proxies, on the other hand, are addresses of real devices, so they are anonymous enough and quickly get past anti-bot software. Their only disadvantage is a relatively high price. The final choice depends on your particular use case. For example, mobile proxies will be the best choice if you shop at a mobile-specific platform. You can look at this and this article to see more detailed comparisons of all proxies and decide what type meets your needs.One more important task is to choose between sticky and rotating proxies. Here, the decision depends on the rules a particular platform implements. For example, as of now, many stores use a queue system, so you need sticky proxies that can hold on to the same IP for at least 10 minutes. Having both types available is the best.",
  },
  {
    title: "What kind of proxies to choose",
    desc: "There goes one more important task – choosing the fitting type of proxies. Earlier, data center proxies were acceptable, as they were cheap, but now, as detection systems become sophisticated, they aren’t the first choice. Evidently, they are neatly organized and belong to huge data centers, so that looks suspicious, and you can receive a ban. Residential and mobile proxies, on the other hand, are addresses of real devices, so they are anonymous enough and quickly get past anti-bot software. Their only disadvantage is a relatively high price. The final choice depends on your particular use case. For example, mobile proxies will be the best choice if you shop at a mobile-specific platform. You can look at this and this article to see more detailed comparisons of all proxies and decide what type meets your needs.One more important task is to choose between sticky and rotating proxies. Here, the decision depends on the rules a particular platform implements. For example, as of now, many stores use a queue system, so you need sticky proxies that can hold on to the same IP for at least 10 minutes. Having both types available is the best.",
  },
];

const shareItems = [
  { image: HyperlinkIcon, href: "" },
  { image: TelegramIcon, href: "" },
  { image: TwitterIcon, href: "" },
  { image: LinkedInIcon, href: "" },
  { image: RedditIcon, href: "" },
];

const categories = [
  { name: "Security", number: 10 },
  { name: "Proxy", number: 12 },
  { name: "Residential", number: 24 },
  { name: "Data center", number: 32 },
];

const recentPosts = [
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
];

const tagLinks = [
  { name: "Proxies and Business", href: "" },
  { name: "Proxy 101", href: "" },
  { name: "Integrations", href: "" },
  { name: "Data Scraping", href: "" },
  { name: "Tutorials", href: "" },
];

const BlogDetails = ({ className }: { className?: string }) => {
  return (
    <div className={cn("max-w-[1320px] mx-auto", className)}>
      <h1 className="text-white font-bold text-32 md:text-40">
        Sneaker proxies: 5 main benefits you need to know about
      </h1>
      <div className="mt-2.5 flex items-center gap-12">
        <div className="flex items-center gap-2">
          <Image src={UserImage} alt="" />

          <div className="flex items-center gap-2">
            <p className="text-bodyGray text-sm leading-7">BY :</p>
            <p className="text-white text-base leading-8">Jennifer R.</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <ClockIcon />
          <p className="text-white text-base leading-8">20 min read</p>
        </div>

        <div className="flex gap-2">
          <CalendarIcon />
          <p className="text-white text-base leading-8">2024/12/24</p>
        </div>
      </div>

      <Image
        quality={100}
        priority
        src={BlogImage}
        alt=""
        className="mt-10 rounded-3xl"
      />

      <div className="grid md:grid-cols-12 gap-6 mt-16">
        <div className="col-span-9 flex flex-col gap-[18px]">
          <div className="flex flex-col">
            <div className="md:pr-[30px] flex flex-col gap-16">
              {blogArticles.map((article, index) => (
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
              {categories.map((category) => (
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
              {recentPosts.map((post, index) => (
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
              {tagLinks.map((tag) => (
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
