import React from "react";

interface FAQProps {
  className?: string;
}

const FAQ: React.FC<FAQProps> = ({ className }) => {
  return <div className={`${className}`}></div>;
};

export default FAQ;
