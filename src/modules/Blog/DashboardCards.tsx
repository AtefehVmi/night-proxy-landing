import DashboardImage from "public/img/blog/dash-page.jpg";
import BillingImage from "public/img/blog/billing-page.jpg";
import ResiImage from "public/img/blog/resi.jpg";
import MobileImage from "public/img/blog/mobile.jpg";
import Image from "next/image";
import Link from "next/link";

const DashboardCards = () => {
  return (
    <div className="border border-white/10 bg-background2 rounded-3xl relative overflow-hidden z-0">
      <p className="text-white font-semibold text-base md:text-2xl text-center mt-10">
        Dashboard Core Proxy
      </p>

      <div className="mt-11 ml-8 flex items-center gap-4">
        <Image quality={100} priority src={DashboardImage} alt="" />
        <Image quality={100} priority src={MobileImage} alt="" />
      </div>

      <div className="mt-3 flex items-center gap-4 mr-8 mb-8">
        <Image quality={100} priority src={ResiImage} alt="" />
        <Image quality={100} priority src={BillingImage} alt="" />
      </div>

      <Link
        href={"https://dashboard.coreproxy.io"}
        className="flex items-center justify-center absolute bottom-12 left-1/2 -translate-x-1/2 z-20"
      >
        <button className="border border-white px-2.5 py-2 rounded-md text-white font-semibold text-xs md:text-13 hover:bg-white/5">
          Go to dashboard
        </button>
      </Link>

      <div className="absolute bottom-0 h-[269px] w-full bg-blog-gradient rounded-b-3xl z-10"></div>
      <div className="absolute bg-custom-radial h-[1253px] w-[1253px] -top-[520px] -left-[500px] rounded-full -z-10"></div>
    </div>
  );
};
export default DashboardCards;
