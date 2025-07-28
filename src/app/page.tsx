"use client";

import Navbar from "@/components/Navbar/Navbar";
import Statistics from "@/modules/DashboardPage/Statistics/Statistics";
import IntroProxy from "@/modules/DashboardPage/IntroProxy/IntroProxy";
import Location from "@/modules/DashboardPage/Location/Location";
import Dashboard from "@/modules/DashboardPage/Dashboard/Dashboard";
import FAQ from "@/modules/DashboardPage/FAQ/FAQ";
import Footer from "@/components/Footer/Footer";
import PricingProxy from "@/modules/DashboardPage/PricingProxy/PricingProxy";
import Hero from "@/modules/DashboardPage/Hero/Hero";
import WhyCoreProxy from "@/modules/DashboardPage/WhyCoreProxy/WhyCoreProxy";
import ReferrerStore from "@/modules/ReferrerStore";
import { CookiesProvider } from "react-cookie";

const Landing = () => {
  return (
    <div
      className="bg-backgroundMain"
      style={{
        backgroundImage:
          "url('/img/ellipse6.svg'), url('/img/Stars.svg'), url('/img/ellipse9.svg') , url('/img/ellipse5.svg'), url('/img/MaskGroup2.svg'), url('/img/MaskGroup1.svg'), url('/img/stars3.svg'), url('/img/stars4.svg'), url('/img/stars5.svg'), url('/img/stars6.svg')",
        backgroundPosition:
          "center top, center top, center 700px, center 3912px, calc(50% - 88px) 1790px, calc(50% - 88px) 5469px, left 3545px, left 6235px, right 0 top 6975px",
        backgroundRepeat:
          "no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat",
      }}
    >
      <CookiesProvider>
        <ReferrerStore />
      </CookiesProvider>
      <Navbar className={"2xl:px-[300px]"} />
      <div className={`container`}>
        <Hero className={"mt-[60px] md:mt-[164px] z-40"} />
        <div className="mx-2 md:mx-20 xl:mx-[172px] z-0">
          <Statistics className={"mt-[60px] md:mt-[186px]"} />
        </div>
        <IntroProxy className={"mt-[150px] md:mt-[220px]"} />
        <PricingProxy className={"mt-[170px] md:mt-[290px]"} />
        <WhyCoreProxy className={"mt-[150px] md:mt-[220px]"} />
        <Location className={"mt-[220px]"} />
        <Dashboard className={"mt-[150px] md:mt-[220px]"} />
        <FAQ className={"mt-[150px] md:mt-[200px]"} />
      </div>

      <div className={`footer`}>
        <Footer className={"mt-[250px] md:mt-[254px] pb-[58px]"} />
      </div>
    </div>
  );
};

export default Landing;
