import Footer from "@/components/Footer/Footer";
import Navbar from "@/components/Navbar/Navbar";
import BlogPosts from "@/modules/Blog/BlogPosts";
import BlogSearch from "@/modules/Blog/BlogSearch";
import DashboardCards from "@/modules/Blog/DashboardCards";
import NewestBlog from "@/modules/Blog/NewestBlog";
import SurfTags from "@/modules/Blog/SurfTags";

const Blogs = () => {
  return (
    <div
      className="bg-backgroundMain min-h-screen *:px-6 *:md:px-0"
      style={{
        backgroundImage:
          "url('/img/ellipse6.svg'), url('/img/Stars.svg'), url('/img/MaskGroup.svg'), url('/img/ellipse5.svg'), url('/img/MaskGroup2.svg'), url('/img/MaskGroup1.svg'), url('/img/stars3.svg'), url('/img/stars4.svg'), url('/img/stars5.svg'), url('/img/stars6.svg')",
        backgroundPosition:
          "center top, center top, center 474px, center 3912px, calc(50% - 88px) 1790px, calc(50% - 88px) 5469px, left 3545px, left 6235px, right 0 top 6975px",
        backgroundRepeat:
          "no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat",
      }}
    >
      <Navbar className={"2xl:px-[300px]"} />

      <div className={`container`}>
        <BlogSearch className="mt-[140px]" />
        <NewestBlog className="mt-[125px]" />
        <BlogPosts className="mt-[100px]" />
        <div className="mt-[100px] grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[1320px] mx-auto">
          <DashboardCards />
          <DashboardCards />
        </div>
        <SurfTags className="mt-[100px]" />
      </div>

      <div className={`footer`}>
        <Footer className={"mt-[250px] md:mt-[184px] pb-[58px]"} />
      </div>
    </div>
  );
};
export default Blogs;
