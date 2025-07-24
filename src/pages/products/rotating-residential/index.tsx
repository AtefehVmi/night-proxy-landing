import Footer from "@/components/Footer/Footer";
import Navbar from "@/components/Navbar/Navbar";
import Comment from "@/modules/DashboardPage/Comment/Comment";
import FAQ from "@/modules/DashboardPage/FAQ/FAQ";
import Hero from "@/modules/Products/Hero";
import Locations from "@/modules/Products/Locations";
import PricingPackage from "@/modules/Products/PricingPackage";
import WhatIsProxy from "@/modules/Products/WhatIsProxy";
import HeroImage from "public/img/products/rotating-hero.png";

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
          title="Rotating Residential Proxies"
          heading="Get Access to 120M+ IPs with the most affordable prices"
          desc="Real Residential IPs spanning across more than 195 countries with reliable uptime and the highest speeds."
          href=""
          className={"mt-[60px] md:mt-[164px]"}
        />

        <Locations className="mt-[228px]" />
        <WhatIsProxy
          className="mt-[220px]"
          stats={{ country: 195, users: 8, ips: 120 }}
          title="Use Cases of Rotating Residential Proxy"
          desc="Rotating Residential proxies are best for when you need real residential IPs and a diverse pool of IPs. They are typically best for uses such as social media management, web scraping, and etc. Our proxies offer the best speeds & low block rate for all your use cases."
        />

        <PricingPackage
          name="presidential"
          label="Pricing Package Rotating Residential"
          features={[
            "Unlimited Sessions",
            "99.9% uptime",
            "Premium ISP providers",
            "SOCKS5 supported",
            "195+ Countries",
            "State/City Targetting",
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
