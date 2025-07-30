import Footer from "@/components/Footer/Footer";
import Navbar from "@/components/Navbar/Navbar";
import Comment from "@/modules/DashboardPage/Comment/Comment";
import FAQ from "@/modules/DashboardPage/FAQ/FAQ";
import Hero from "@/modules/Products/Hero";
import Locations from "@/modules/Products/Locations";
import PricingPackage from "@/modules/Products/PricingPackage";
import WhatIsProxy from "@/modules/Products/WhatIsProxy";
import HeroImage from "public/img/products/unlimited-residential-hero.png";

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
          title="Unlimited Residential"
          heading="Unlimited Traffic Paired With Geolocation Targetting"
          desc="Get everything you need from a residential proxy: unlimited traffic, geolocation targetting and sticky sessions!"
          href=""
          className={"mt-[60px] md:mt-[164px]"}
        />

        <Locations className="mt-48" />
        <WhatIsProxy
          className="mt-48"
          stats={{ country: 1000, users: 8, ips: 4 }}
          title="What is Unlimited Residential Proxy"
          desc="Unlimited Residential Proxies have no traffic cap and can rotate between a large pool of IPs among multiple countries. CoreProxy offers sticky sessions on unlimited proxies which makes them great for all types of usecases."
        />

        <PricingPackage
          name="unlimited_residential"
          label="Pricing Package Unlimited Residential"
          features={[
            "Unlimited traffic",
            "Geolocation Enabled",
            "99.9% uptime",
            "Sticky Sessions",
            "SOCKS5 supported",
            "Premium IPs",
          ]}
          className="mt-48"
        />

        <FAQ className="mt-48 mb-48" />
      </div>

      <div className={`footer`}>
        <Footer className={"mt-[250px] md:mt-[254px] pb-[58px]"} />
      </div>
    </div>
  );
};
export default ResidentialPage;
