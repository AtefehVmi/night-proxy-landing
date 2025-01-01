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

const Landing = () => {
  return (
    <div className="bg-black">
      <Navbar className={"2xl:px-[300px]"} />

      <Hero className={"mt-[164px]"} />
      <Statistics className={"mt-[186px] mx-[172px] 2xl:mx-[440px]"} />
      <IntroProxy className={"mt-[220px] mx-[60px] 2xl:mx-[300px]"} />
      <PricingProxy className={"mt-[290px] mx-[60px] 2xl:mx-[300px]"} />
      <WhyCoreProxy className={"mt-[220px] mx-[60px] 2xl:mx-[300px]"} />
      <Location className={"mt-[220px] mx-[60px] 2xl:mx-[300px]"} />
      <Dashboard className={"mt-[220px] mx-[60px] 2xl:mx-[300px]"} />
      <Comment className={"mt-[240px] mx-[60px] 2xl:mx-[300px]"} />
    </div>
  );
};

export default Landing;
