/* eslint-disable */
import Link from "next/link";
import { forwardRef, useEffect, useState } from "react";
import * as Slider from "@radix-ui/react-slider";
import CheckIcon from "public/img/icons/check.svg";
import Button from "@/components/Button/Button";

export const PRODUCTS = {
  RESIDENTIAL: 1,
  PREMIUM_RESIDENTIAL: 9,
  MOBILE_LTE: 5,
  ROTATING_MOBILE: 7,
  ROTATING_DC: 8,
};

const ThumbTooltip = forwardRef(
  ({ title, price, offset, ...props }: any, ref) => {
    return (
      <div
        {...props}
        className="absolute bg-[#283039] rounded-10 p-2 lg:p-3 -top-16 left-1/2 -translate-x-[46%] whitespace-nowrap"
      >
        <div className="flex gap-2 sm:gap-3 text-sm sm:text-base">
          <p>{title}</p>{" "}
          {typeof price !== "undefined" && (
            <>
              <span className="w-[1px] bg-white/20"></span>
              <p className="text-primary">${price}</p>
            </>
          )}
        </div>
        <div
          className={`absolute w-3 h-3 bg-[#283039] transform rotate-45 ${offset} -translate-y-3 left-1/3 -bottom-4 -z-10`}
        ></div>
      </div>
    );
  }
);

const SliderStep = (info: any[], id: any, currentDuration: number) => {
  if (id !== 1 || id !== 5) {
    return Array.from({ length: info?.length }).map((_, index) => {
      const bg = currentDuration / 10 > index ? "bg-primary" : "bg-[#565F6A]";
      return (
        <div
          key={index}
          style={{ boxShadow: "0px 0px 15px 0px #0000001A" }}
          className={`${bg} w-[19px] h-[19px] mt-[2px] rounded-full relative`}
        />
      );
    });
  }
};

const PricingCalculator = ({
  id,
  plans,
  features,
}: {
  id: number;
  plans: any;
  features: any[];
}) => {
  const [price, setPrice] = useState<string | number>(0);
  const [selectedDuration, setSelectedDuration] = useState<any>([0]);
  const [info, setInfo] = useState<any>([]);
  const [discountDetails, setDiscountDetails] = useState<
    {
      maxNumber: number;
      discountRate: number;
    }[]
  >([]);
  const [discount, setDiscount] = useState<number | string>(0);

  const handleSliderChange = (value: any) => {
    value;
  };

  const getValue = () => {
    if (id === PRODUCTS.RESIDENTIAL || id === PRODUCTS.PREMIUM_RESIDENTIAL) {
      if (isNaN(+discount)) {
        return 0;
      }
      return +discount * 100;
    } else if (id === PRODUCTS.MOBILE_LTE || id === PRODUCTS.ROTATING_MOBILE) {
      return "";
    } else {
      return info[selectedDuration / 10]?.name ?? "Loading...";
    }
  };

  const getValueBeforeDiscount = () => {
    var discountFlat = discount;
    if (!discountFlat) {
      return price;
    }
    if (+discountFlat > 1) {
      discountFlat = +discountFlat / 100;
    }
    return (+price / (1 - +discountFlat)).toFixed(2);
  };

  useEffect(() => {
    if (!plans) {
      return;
    }
    if (isDurationProxy(id)) {
      setSelectedDuration([0]);
    } else {
      setSelectedDuration([1]);
    }
    var data = plans.map((el: any, index: number) => {
      var transformed = { ...el };
      if (el.duration === 60) {
        transformed.discount = 5;
      } else if (el.duration === 90) {
        transformed.discount = 10;
      }
      return transformed;
    });
    if (id === PRODUCTS.ROTATING_DC || id === PRODUCTS.MOBILE_LTE) {
      data = data.slice(1, data.length);
    }
    setInfo(data);
    setPrice(data?.[0].ppu);
  }, [plans]);

  useEffect(() => {
    if (!id) {
      return;
    }
    if (id === PRODUCTS.PREMIUM_RESIDENTIAL) {
      let discount = 0;
      let newPrice = 0;
      if (discountDetails?.length !== 0) {
        for (var i in discountDetails) {
          if (selectedDuration < discountDetails[i].maxNumber) {
            discount = discountDetails[i].discountRate / 100;
            newPrice = selectedDuration * info[0]?.ppu * (1 - discount);
            break;
          }
        }
        setDiscount(discount);
        var price = (info[0]?.ppu * selectedDuration * (1 - discount)).toFixed(
          2
        );
        setPrice(price);
      }
    } else if (id === PRODUCTS.MOBILE_LTE || id === PRODUCTS.ROTATING_MOBILE) {
      setPrice(info[0]?.ppu * (selectedDuration ?? 0));
    } else {
      const selectedPlan = info[selectedDuration / 10];
      setPrice(selectedPlan?.ppu ?? 0);
      if (selectedPlan?.discount) {
        setDiscount(`${selectedPlan.discount}`);
      } else {
        setDiscount(0);
      }
    }
  }, [selectedDuration]);

  const isDurationProxy = (id: number) =>
    ![
      PRODUCTS.PREMIUM_RESIDENTIAL,
      PRODUCTS.MOBILE_LTE,
      PRODUCTS.ROTATING_MOBILE,
    ].includes(id);

  const details = [
    {
      name: "Price",
      value: `$${getValueBeforeDiscount()}`,
      unit: isDurationProxy(id) ? "/ Proxy" : "",
    },
    {
      name:
        id === PRODUCTS.PREMIUM_RESIDENTIAL
          ? "Discount"
          : [PRODUCTS.MOBILE_LTE, PRODUCTS.ROTATING_MOBILE].includes(id)
          ? ""
          : "Duration",
      unit:
        id === PRODUCTS.RESIDENTIAL ||
        (id === PRODUCTS.PREMIUM_RESIDENTIAL && !isDurationProxy(id))
          ? "%"
          : "",
      value: getValue(),
    },
    ...(isDurationProxy(id)
      ? [
          {
            name: "Discount",
            unit: "",
            value: `${discount ? `${discount}%` : "-"}`,
          },
        ]
      : [{}]),
    {
      name: "Total Price",
      value: `$${price}`,
      unit: "",
      important: true,
    },
  ];

  return (
    <div className="grid gap-10 md:gap-0 grid-cols-1 md:grid-cols-[475px_calc(100%_-_475px)] xl:grid-cols-[535px_calc(100%_-_535px)] rounded-3xl bg-background2 border-[1px] border-[#FFFFFF1A]">
      <div className="flex flex-col gap-4 pt-5 md:py-8 px-4 md:px-8">
        <div className="w-full min-w-[200px] md:min-w-[300px] max-w-[471px] flex items-center justify-between gap-[30px]">
          <div className="w-full min-w-[250px] md:max-w-[471px] h-auto">
            {!isDurationProxy(id) ? (
              <Slider.Root
                className="relative flex items-center select-none touch-none w-full h-5"
                defaultValue={[0]}
                value={selectedDuration}
                max={100}
                min={1}
                step={1}
                onValueChange={handleSliderChange}
              >
                <Slider.Track className="bg-background400 relative grow rounded-full h-[14px]">
                  <Slider.Range className="absolute bg-primary rounded-full h-full" />
                </Slider.Track>
                <Slider.Thumb className="block w-6 h-6 bg-primary shadow-range-thumb rounded-full border-[4px] border-white focus:outline-none">
                  {id === PRODUCTS.PREMIUM_RESIDENTIAL ||
                  id === PRODUCTS.ROTATING_MOBILE ? (
                    <ThumbTooltip
                      title={`${selectedDuration} GB`}
                      price={price}
                      offset={"translate-x-2.5"}
                    />
                  ) : (
                    <ThumbTooltip
                      title={`${selectedDuration} ${
                        selectedDuration[0] === 1 ? "Proxy" : "Proxies"
                      }`}
                      offset={"translate-x-1"}
                    />
                  )}
                </Slider.Thumb>
              </Slider.Root>
            ) : (
              <Slider.Root
                className="relative flex items-center select-none touch-none w-full h-5"
                max={(info.length - 1) * 10}
                value={selectedDuration}
                min={0}
                minStepsBetweenThumbs={10}
                step={10}
                onValueChange={handleSliderChange}
              >
                <Slider.Track className="bg-background400 relative grow rounded-full h-[14px]">
                  <Slider.Range className="absolute bg-primary rounded-full h-full" />
                  <div className="flex w-full justify-between absolute left-0 right-0 -z-30 -top-2">
                    {SliderStep(info, id, selectedDuration)}
                  </div>
                </Slider.Track>
                <Slider.Thumb className="block w-6 h-6 bg-primary shadow-range-thumb rounded-full border-[4px] border-white focus:outline-none">
                  <ThumbTooltip
                    title={`${
                      info[selectedDuration / 10]?.name ?? "Loading..."
                    }`}
                    offset={"translate-x-1"}
                  />
                </Slider.Thumb>
              </Slider.Root>
            )}
          </div>
        </div>

        <div className="rounded-xl bg-background1 p-1 md:p-3 flex items-center justify-between">
          <div className="flex items-center gap-1">
            <p className="font-montserrat text-xs leading-[24px] font-normal text-bodyGray">
              Price:
            </p>
            <p className="text-white font-montserrat font-semibold text-sm leading-[28px]">
              ${price}
            </p>
          </div>

          <div className="flex items-center gap-1">
            <p className="font-montserrat text-xs leading-[24px] font-normal text-bodyGray">
              Price 13GB :
            </p>
            <p className="text-white font-montserrat font-semibold text-sm leading-[28px]">
              ${2}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 whitespace-nowrap gap-3 md:gap-[31px]">
          {features.map((feature, index) => (
            <div className="flex items-center justify-start gap-3" key={index}>
              <CheckIcon />
              <p className="font-montserrat font-normal text-xs md:text-sm lg:text-base text-white leading-[32px]">
                {feature}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center md:flex-row">
        <div className="block mb-7 md:hidden w-[265px] h-[1px] text-transparent bg-background500 text-center">
          -
        </div>

        <div className="hidden md:block w-[1px] h-[308px] text-transparent bg-background500 text-center">
          -
        </div>
        <div className="flex flex-col w-full gap-8 md:gap-[56px] pb-5 md:py-[55px] px-[38px]">
          <div className="flex flex-col gap-3 md:gap-[25px]">
            {details.map((detail, index) => (
              <div className="flex items-center justify-between" key={index}>
                <p className="text-bodyGray text-sm font-normal leading-[28px] font-montserrat">
                  {detail?.name}
                </p>
                <p className="text-white font-semibold font-montserrat text-base md:text-lg leading-[36px]">
                  {detail?.value} {detail?.unit}
                </p>
              </div>
            ))}
          </div>
          <Link href={"https://dashboard.coreproxy.io"} className="w-full">
            <Button variant={"primary"} fullWidth={true}>
              Buy Now
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PricingCalculator;
