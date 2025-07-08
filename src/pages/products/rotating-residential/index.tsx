import Footer from "@/components/Footer/Footer";
import Navbar from "@/components/Navbar/Navbar";
import Comment from "@/modules/DashboardPage/Comment/Comment";
import FAQ from "@/modules/DashboardPage/FAQ/FAQ";
import Hero from "@/modules/Products/Hero";
import Locations from "@/modules/Products/Locations";
import PricingPackage from "@/modules/Products/PricingPackage";
import WhatIsProxy from "@/modules/Products/WhatIsProxy";
import HeroImage from "public/img/products/residential-hero.png";

const ResidentialPage = () => {
  return (
    <div
      className="bg-backgroundMain min-h-screen"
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
        <Hero
          image={HeroImage}
          title="Access the Web Freely: "
          heading="Say Goodbye to Blocks and Restrictions."
          desc="Perfect for market research, ad testing, and social media management — go undetected every time."
          href=""
          className={"mt-[60px] md:mt-[164px]"}
        />

        <Locations className="mt-[228px]" />
        <WhatIsProxy
          className="mt-[220px]"
          stats={{ country: 1000, users: 8, ips: 4 }}
          title="What is a Residential Proxy"
          desc="A residential proxy is an intermediary server that routes internet traffic through an IP address tied to a real physical location provided by an Internet Service Provider (ISP), rather than a data center. These IP addresses are assigned to actual households, making the traffic appear as though it originates from a legitimate residential user."
        />

        <PricingPackage
          label="Pricing Package Residentials"
          features={[
            "Unlimited traffic",
            "Unlimited traffic",
            "99.9% uptime",
            "Premium ISP providers",
            "SOCKS5 supported",
            "Dedicated",
            "Dedicated",
            "API access",
          ]}
          className="mt-[220px]"
        />

        <Comment className="mt-[242px]" />
        <FAQ className="mt-[239px] mb-[289px]" />
      </div>

      <div className={`footer`}>
        <Footer className={"mt-[250px] md:mt-[254px] pb-[58px]"} />
      </div>
    </div>
  );
};
export default ResidentialPage;
