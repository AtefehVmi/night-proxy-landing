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
      <header className="flex items-start gap-3">
        {icon && (
          <div className="flex items-center justify-center">
            {React.cloneElement(icon, {
              className: "h-8 w-8",
            })}
          </div>
        )}
        <p className="text-white font-semibold font-montserrat text-lg leading-[36px]">
          {title}
        </p>
      </header>
    </Card>
  );
};

export default ProxyCard;
