import USFlag from "public/img/flags/united-states.svg?url";
import RussiaFlag from "public/img/flags/russia.svg?url";
import JapanFlag from "public/img/flags/japan.svg?url";
import GermanyFlag from "public/img/flags/germany.svg?url";
import TurkeyFlag from "public/img/flags/turkey.svg?url";
import IrelnadFlag from "public/img/flags/ireland.svg?url";
import GreeceFlag from "public/img/flags/greece.svg?url";
import CanadaFlag from "public/img/flags/canada.svg?url";
import ItalyFlag from "public/img/flags/italy.svg?url";
import FranceFlag from "public/img/flags/france.svg?url";
import UkFlag from "public/img/flags/uk.svg?url";

import { cn } from "@/utils/cn";
import Image from "next/image";

const countries = [
  { name: "United States", ips: 2316791, flag: USFlag },
  { name: "United Kingdom", ips: 956262, flag: UkFlag },
  { name: "Canada", ips: 588437, flag: CanadaFlag },
  { name: "Germany", ips: 864182, flag: GermanyFlag },
  { name: "Turkey", ips: 428506, flag: TurkeyFlag },
  { name: "Italy", ips: 696832, flag: ItalyFlag },
  { name: "France", ips: 967890, flag: FranceFlag },
  { name: "Ireland", ips: 205109, flag: IrelnadFlag },
  { name: "Greece", ips: 259542, flag: GreeceFlag },
  { name: "Japan", ips: 487067, flag: JapanFlag },
  { name: "Russia", ips: 487067, flag: JapanFlag },
];

const Locations = ({
  className,
  title,
  description,
}: {
  className?: string;
  title?: string;
  description?: string;
}) => {
  return (
    <div className={cn("max-w-[1320px] mx-auto px-6 lg:px-0", className)}>
      <div className="max-w-[730px] mx-auto">
        <p className="text-sm md:text-32 font-semibold text-white text-center font-montserrat">
          {title ?? "Target 195+ Countries"}
        </p>
        <p className="mt-4 text-xs md:text-base md:leading-8 text-bodyGray text-center font-montserrat">
          {description ?? (
            <>
              With more than 195 countries for and city/state targetting
              supported in our rotating residential proxies, get the most out of
              every request!
            </>
          )}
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
