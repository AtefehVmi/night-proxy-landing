"use client";

import { useEffect } from "react";

import { useSearchParams } from "next/navigation";
import { useCookies } from "react-cookie";

const ReferrerStore = () => {
  const params = useSearchParams();
  // eslint-disable-next-line
  const [cookies, setCookie] = useCookies();

  useEffect(() => {
    const referrer = params.get("r");

    if (referrer) {
      setCookie("referrer", referrer, {
        maxAge: 7 * 60 * 60 * 24,
        domain: ".coreproxy.io",
      });
      setCookie("referrer", referrer, {
        maxAge: 7 * 60 * 60 * 24,
        domain: "coreproxy.io",
        sameSite: "lax",
      });
    }
  }, [params]);

  return null;
};

export default ReferrerStore;
