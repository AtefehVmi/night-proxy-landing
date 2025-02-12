import axios from "axios";

export const instance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASEURL,
  withCredentials: true,
});

export async function getPricings(): Promise<{
  residential: any[];
  datacenter: any[];
  mobile: any[];
}> {
  const { data } = await instance.get("public/pricings/");
  return data;
}
