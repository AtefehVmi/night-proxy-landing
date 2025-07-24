import Footer from "@/components/Footer/Footer";
import Navbar from "@/components/Navbar/Navbar";
import Comment from "@/modules/DashboardPage/Comment/Comment";
import FAQ from "@/modules/DashboardPage/FAQ/FAQ";
import Hero from "@/modules/Products/Hero";
import Locations from "@/modules/Products/Locations";
import PricingPackage from "@/modules/Products/PricingPackage";
import WhatIsProxy from "@/modules/Products/WhatIsProxy";
import HeroImage from "public/img/products/mobile-hero.png";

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
          title="Mobile Proxies:"
          heading="Fast, Reliable, and Unblockable — All at a Tiny Cost."
          desc="They utilize high-speed mobile internet, providing fast and reliable connections."
          href=""
          className={"mt-[60px] md:mt-[164px]"}
        />

        <Locations className="mt-[228px]" />
        <WhatIsProxy
          className="mt-[220px]"
          stats={{ country: 1000, users: 8, ips: 4 }}
          title="What is a Mobile Proxy"
          desc="A mobile proxy is a type of proxy server that routes internet traffic through IP addresses assigned by mobile network operators (like 4G/5G networks) to real mobile devices, such as smartphones and tablets. These proxies make it appear as if the traffic originates from a genuine mobile user, providing a high level of anonymity and authenticity."
        />

        <PricingPackage
          label="Pricing Package Mobile"
          name="mobile"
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
