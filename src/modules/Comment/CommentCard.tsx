import React from "react";
import Card from "./Card";

export interface ProxyCardsProps {
  image?: React.ReactElement<{ className?: string }>;
  title?: string;
  children?: React.ReactNode;
}

const ProxyCard: React.FC<ProxyCardsProps> = (props) => {
  const { image, title, children } = props;
  return (
    <Card>
      <header className="flex items-start gap-3">
        {image && (
          <div className="flex items-center justify-center rounded-full">
            {React.cloneElement(image)}
          </div>
        )}
        <div className="flex flex-col justify-center py-[3px] gap-[2px]">
          <p className="text-white font-semibold font-montserrat text-base leading-[32px]">
            {title}
          </p>
          <p className="text-bodyGray text-sm leading-[28px] font-montserrat font-normal mt-[-7px]">
            Proxy
          </p>
        </div>
      </header>
      <main className="mt-2 font-montserrat text-bodyGray font-normal text-sm leading-[28px]">
        {children}
      </main>
    </Card>
  );
};

export default ProxyCard;
