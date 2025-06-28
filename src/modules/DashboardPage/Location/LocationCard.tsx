import React from "react";
import Card from "./Card";

export interface ProxyCardsProps {
  icon?: React.ReactElement<{ className?: string }>;
  title?: string;
}

const ProxyCard: React.FC<ProxyCardsProps> = (props) => {
  const { icon, title } = props;
  return (
    <Card>
      <header className="flex items-start gap-1 md:gap-3">
        {icon && (
          <div className="flex h-4 w-4 md:h-8 md:w-8 items-center justify-center">
            {React.cloneElement(icon, {
              className: "h-4 w-4 md:h-8 md:w-8",
            })}
          </div>
        )}
        <p className="text-white whitespace-nowrap font-semibold font-montserrat text-xs md:text-lg leading-3 md:leading-[36px]">
          {title}
        </p>
      </header>
    </Card>
  );
};

export default ProxyCard;
