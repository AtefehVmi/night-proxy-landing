import USFlag from "public/img/flags/united-states.svg?url";
import SwedenFlag from "public/img/flags/sweden.svg?url";
import SKoreaFlag from "public/img/flags/south-korea.svg?url";
import RussiaFlag from "public/img/flags/russia.svg?url";
import EnglandFlag from "public/img/flags/england.svg?url";
import JapanFlag from "public/img/flags/japan.svg?url";
import GermanyFlag from "public/img/flags/germany.svg?url";
import TurkeyFlag from "public/img/flags/turkey.svg?url";
import MexicoFlag from "public/img/flags/mexico.svg?url";
import IcelandFlag from "public/img/flags/iceland.svg?url";
import IrelnadFlag from "public/img/flags/ireland.svg?url";
import GreeceFlag from "public/img/flags/greece.svg?url";
import { cn } from "@/utils/cn";
import Image from "next/image";

const countries = [
  { name: "United States", ips: 234345876, flag: USFlag },
  { name: "Sweden", ips: 234345876, flag: SwedenFlag },
  { name: "South Korea", ips: 234345876, flag: SKoreaFlag },
  { name: "Russia", ips: 234345876, flag: RussiaFlag },
  { name: "England", ips: 234345876, flag: EnglandFlag },
  { name: "Japan", ips: 234345876, flag: JapanFlag },
  { name: "Germany", ips: 234345876, flag: GermanyFlag },
  { name: "Turkey", ips: 234345876, flag: TurkeyFlag },
  { name: "Mexico", ips: 234345876, flag: MexicoFlag },
  { name: "Iceland", ips: 234345876, flag: IcelandFlag },
  { name: "Ireland", ips: 234345876, flag: IrelnadFlag },
  { name: "Greece", ips: 234345876, flag: GreeceFlag },
];

const Locations = ({ className }: { className?: string }) => {
  return (
    <div className={cn("max-w-[1320px] mx-auto px-6 lg:px-0", className)}>
      <div className="max-w-[730px] mx-auto">
        <p className="text-sm md:text-32 font-semibold text-white text-center font-montserrat">
          Top Proxy Locations
        </p>
        <p className="mt-4 text-xs md:text-base md:leading-8 text-bodyGray text-center font-montserrat">
          Utilize one of the market&apos;s most reliable and largest proxy
          services, covering 195 countries globally, as well as collect public
          data block-free with AI-based Web Unblocker.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-x-2 md:gap-x-6 gap-y-8">
        {countries.map((country) => (
          <div
            className="rounded-2xl border border-white/10 py-4 pl-4 bg-backgroundMain flex items-center gap-3"
            key={country.name}
          >
            <Image
              src={country.flag}
              alt=""
              className="w-12 h-12 md:h-[72px] md:w-[72px]"
            />
            <div>
              <p className="text-sm md:text-xl font-semibold text-white font-montserrat">
                {country.name}
              </p>
              <p className="text-xs md:text-base text-bodyGray font-montserrat">
                {country.ips.toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Locations;
