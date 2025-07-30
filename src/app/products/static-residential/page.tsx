import Footer from "@/components/Footer/Footer";
import Navbar from "@/components/Navbar/Navbar";
import Comment from "@/modules/DashboardPage/Comment/Comment";
import FAQ from "@/modules/DashboardPage/FAQ/FAQ";
import Hero from "@/modules/Products/Hero";
import Locations from "@/modules/Products/Locations";
import PricingPackage from "@/modules/Products/PricingPackage";
import WhatIsProxy from "@/modules/Products/WhatIsProxy";
import HeroImage from "public/img/products/static-resi-hero.png";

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
          title="Static Residential Proxies"
          heading="Get Everything You Need From a Static Residential Proxy"
          desc="Real ISP IPs with unlimited traffic, geolocation targetting, dedicated residential IP, highly reliable uptimes and fast speeds!"
          href=""
          className={"mt-[60px] md:mt-[164px]"}
        />

        <Locations
          title="Purchase From 31+ Available Countries"
          description="Get a dedicated residential IP from one of 31+ available countries among more than a million available IPs"
          className="mt-[228px]"
        />
        <WhatIsProxy
          className="mt-[220px]"
          stats={{ country: 31, users: 8, ips: 1 }}
          title="What is a Static Residential Proxy"
          desc="Static Residential Proxy offers dedicated residential IPs which is perfect for when you need to use a single IP from a specific location (for example, gaming) or you need high speeds and unlimited traffic usage."
        />

        <PricingPackage
          name="static_residential"
          label="Static Residential Pricing"
          features={[
            "Unlimited traffic",
            "Dedicated IP",
            "31+ Countries",
            "99.9% uptime",
            "Premium ISP providers",
            "SOCKS5 supported",
          ]}
          className="mt-[220px]"
        />

        <FAQ className="mt-[239px] mb-[289px]" />
      </div>

      <div className={`footer`}>
        <Footer className={"mt-[250px] md:mt-[254px] pb-[58px]"} />
      </div>
    </div>
  );
};
export default ResidentialPage;
