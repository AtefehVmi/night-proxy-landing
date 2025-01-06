import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../modules/Hero/Hero";
import Statistics from "../../modules/Statistics/Statistics";
import IntroProxy from "../../modules/IntroProxy/IntroProxy";
import PricingProxy from "../../modules/PricingProxy/PricingProxy";
import WhyCoreProxy from "../../modules/WhyCoreProxy/WhyCoreProxy";
import Location from "../../modules/Location/Location";
import Dashboard from "../../modules/Dashboard/Dashboard";
import Comment from "../../modules/Comment/Comment";
import FAQ from "../../modules/FAQ/FAQ";
import Footer from "../../components/Footer/Footer";

const Landing = () => {
  return (
    <div
      className="bg-backgroundMain"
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
      <Hero className={"mt-[60px] md:mt-[164px]"} />
      <Statistics
        className={
          "mt-[60px] md:mt-[186px] mx-2 xl:mx-[172px] 2xl:mx-[440px] 3xl:mx-[620px]"
        }
      />
      <IntroProxy
        className={
          "mt-[150px] md:mt-[220px] mx-2 xl:mx-[60px] 2xl:mx-[300px] 3xl:mx-[620px]"
        }
      />
      <PricingProxy
        className={
          "mt-[170px] md:mt-[290px] mx-2 xl:mx-[60px] 2xl:mx-[300px] 3xl:mx-[620px]"
        }
      />
      <WhyCoreProxy
        className={
          "mt-[150px] md:mt-[220px] mx-2 xl:mx-[60px] 2xl:mx-[300px] 3xl:mx-[620px]"
        }
      />
      <Location
        className={"mt-[220px] mx-2 xl:mx-[60px] 2xl:mx-[300px] 3xl:mx-[620px]"}
      />
      <Dashboard
        className={
          "mt-[150px] md:mt-[220px] mx-2 xl:mx-[60px] 2xl:mx-[300px] 3xl:mx-[620px]"
        }
      />
      <Comment
        className={
          "mt-[150px] md:mt-[240px] mx-2 xl:mx-[60px] 2xl:mx-[300px] 3xl:mx-[620px]"
        }
      />
      <FAQ
        className={
          "mt-[150px] md:mt-[200px] mx-2 xl:mx-[224px] 2xl:mx-[300px] 3xl:mx-[620px]"
        }
      />
      <Footer className={"mt-[250px] md:mt-[254px] 2xl:px-[300px] pb-[58px]"} />
    </div>
  );
};

export default Landing;
