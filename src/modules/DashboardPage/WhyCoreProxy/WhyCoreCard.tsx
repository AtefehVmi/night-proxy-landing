import React from "react";
import Card from "./Card";

export interface ProxyCardsProps {
  icon?: React.ReactElement<{ className?: string }>;
  title?: string;
  children?: React.ReactNode;
}

const ProxyCard: React.FC<ProxyCardsProps> = (props) => {
  const { icon, title, children } = props;
  return (
    <Card>
      <header className="flex items-center justify-start gap-2">
        {icon && (
          <div className="flex items-center justify-center shrink-0">
            {React.cloneElement(icon, {
              className: "h-[18px] w-[18px]",
            })}
          </div>
        )}
        <div className="flex flex-col justify-center">
          <p className="text-white font-semibold font-montserrat text-sm leading-[28px] whitespace-nowrap">
            {title}
          </p>
        </div>
      </header>
      <main className="font-montserrat text-bodyGray font-normal text-xs leading-[24px] whitespace-nowrap">
        {children}
      </main>
    </Card>
  );
};

export default ProxyCard;
