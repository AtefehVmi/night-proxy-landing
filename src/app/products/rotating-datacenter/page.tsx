import Footer from "@/components/Footer/Footer";
import Navbar from "@/components/Navbar/Navbar";
import Comment from "@/modules/DashboardPage/Comment/Comment";
import FAQ from "@/modules/DashboardPage/FAQ/FAQ";
import Hero from "@/modules/Products/Hero";
import Locations from "@/modules/Products/Locations";
import PricingPackage from "@/modules/Products/PricingPackage";
import WhatIsProxy from "@/modules/Products/WhatIsProxy";
import HeroImage from "public/img/products/datacenter-hero.png";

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
          title="Rotating Datacenter Proxies"
          heading="Unlimited Traffic & Premium IPs in 120+ Countries"
          desc="Get access to unlimited traffic & high quality rotating datacenter IP pool across 120+ countries"
          href=""
          className={"mt-[60px] md:mt-[164px]"}
        />

        <Locations className="mt-48" />
        <WhatIsProxy
          className="mt-48"
          stats={{ country: 1000, users: 8, ips: 4 }}
          title="What is a Rotating Datacenter Proxy"
          desc="Rotating Datacenter proxies offer a new IP on each request, with the option of using one IP for longer durations. They also offer unlimited traffic and the highest speeds which makes them perfect across multiple use cases."
        />

        <PricingPackage
          name="rotating_datacenter"
          label="Pricing Package Rotating Datacenter"
          features={[
            "Unlimited traffic",
            "120+ Countries",
            "99.9% uptime",
            "Premium Datacenters",
            "SOCKS5 supported",
            "Sticky Sessions",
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
