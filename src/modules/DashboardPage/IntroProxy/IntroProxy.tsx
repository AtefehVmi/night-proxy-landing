"use client";

import useFetch from "@/hooks/useFetch";
import ProxyCard from "./ProxyCard";
import HomeIcon from "public/img/icons/home-location-alt.svg";
import MarkerTimeIcon from "public/img/icons/marker-time.svg";
import MobileIcon from "public/img/icons/mobile-button.svg";
import ServerIcon from "public/img/icons/server-path.svg";
import React from "react";
import { getPricings } from "@/services/Api";

interface IntroProxyProps {
  className?: string;
}
const IntroProxy: React.FC<IntroProxyProps> = ({ className }) => {
  const { data } = useFetch(getPricings, true);
  console.log(data);

  return (
    <div
      className={`${className} flex flex-col gap-8 md:gap-[56px]`}
      id="products"
    >
      <div className="flex flex-col items-center justify-center gap-4 px-10 md:px-16 lg:px-[295px]">
        <p className="text-white whitespace-nowrap font-montserrat font-semibold text-sm md:text-[25px] lg:text-[32px] leading-[64px]">
          A proxy for all your needs
        </p>
        <p className="text-bodyGray font-montserrat font-normal text-xs md:text-sm lg:text-base leading-5 md:leading-[32px] text-center">
          No matter what kind of use case you have, we got your back! With 6
          different types of proxies, we cover all your needs. With more than
          195+ countries and 120M+ IP addresses available.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6 relative">
        <ProxyCard
          unit="GB"
          price={data?.residential?.[0].plans?.[0].price}
          title={"Rotating Residential"}
          icon={<HomeIcon />}
        >
          120M+ Real residential IPs with options to rotate IP or stick for a
          certain duration.
        </ProxyCard>

        <ProxyCard
          unit="Month"
          price={data?.residential?.[1].plans?.[3].price}
          title={"Static Residential"}
          icon={<HomeIcon />}
        >
          A real residential home IP, leased only to you for a specific
          duration, with unlimited traffic.
        </ProxyCard>

        <ProxyCard
          unit="Month"
          price={data?.datacenter?.[0].plans?.[0].price}
          title={"Static Datacenter"}
          icon={<ServerIcon />}
        >
          Highest speeds, cheapest prices with unlimited traffic, but higher
          chance for restrictions.
        </ProxyCard>

        <ProxyCard
          unit="Day"
          price={data?.residential?.[2].plans?.[0].price}
          title={"Unlimited Residential"}
          icon={<MarkerTimeIcon />}
        >
          Everything you need from residential IPs. Unlimited traffic, real
          residential IPs and long durations.
        </ProxyCard>

        <ProxyCard
          unit="IP"
          price={data?.mobile?.[0].plans?.[0].price}
          title={"LTE Mobile"}
          icon={<MobileIcon />}
        >
          Real mobile IPs with unlimited traffic and with the high speeds that
          LTE networks provide.
        </ProxyCard>

        <ProxyCard
          unit="Day"
          price={data?.datacenter?.[1].plans?.[0].price}
          title={"Rotating Datacenter"}
          icon={<ServerIcon />}
        >
          Rotate your IP easily to avoid detections, with unlimited traffic and
          multiple countries to choose from.
        </ProxyCard>
      </div>
    </div>
  );
};

export default IntroProxy;
