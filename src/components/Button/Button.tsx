import React, { CSSProperties, ReactNode } from "react";
import Loader from "../Loader/Loader";

interface ButtonProps {
  fullWidth?: boolean;
  backgroundColor?: string;
  loading?: boolean;
  icon?: ReactNode;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  children?: ReactNode;
  style?: CSSProperties;
  variant?:
    | "primary"
    | "filled"
    | "secondary"
    | "tertiary"
    | "primarySmall"
    | "outlined";
}

const Button: React.FC<ButtonProps> = ({
  fullWidth = false,
  backgroundColor,
  loading,
  icon,
  type = "button",
  onClick,
  className,
  disabled,
  children,
  style,
  variant,
  ...props
}) => {
  const baseStyle =
    "flex align-middle gap-1 items-center font-montserrat justify-center text-[14px] leading-[28px]";
  let variantStyle = `rounded-[6px]`;
  switch (variant) {
    case "primary":
      variantStyle = `${variantStyle} px-4 md:px-8 py-2 md:py-[10px] bg-primary font-semibold text-white`;
      break;

    case "filled":
      variantStyle = `rounded-md px-5 py-4 bg-primaryBlack text-white`;
      break;
    case "secondary":
      variantStyle = `${variantStyle} bg-background400 hover:bg-primary px-[10px] py-[7px] text-white font-normal text-xs leading-[24px]`;
      break;
    case "tertiary":
      variantStyle = `${variantStyle} hover:bg-primary px-8 py-[10px] text-white font-semibold`;
      break;
    case "primarySmall":
      variantStyle = `rounded-[12px] p-1 md:p-2 bg-primary font-semibold text-white`;
      break;
    case "outlined":
      variantStyle = `border border-white px-2.5 py-2 rounded-md text-white font-semibold text-13`;
    default:
      variantStyle = `${variantStyle} px-4 py-2 bg-gray-200 text-black`; // Default style
      break;
  }

  const fullWidthStyle = fullWidth ? "w-full" : "";
  const customStyle = {
    backgroundColor,
    ...style,
  };

  return (
    <button
      onClick={onClick}
      type={type}
      disabled={disabled}
      aria-label={children ? String(children) : "Button"}
      title={children ? String(children) : "Button"}
      {...props}
      className={`${baseStyle} ${variantStyle} ${fullWidthStyle} ${
        className || ""
      } buttonPosition hover:bg-primary/80 disabled:cursor-default disabled:bg-gray-500`}
      style={customStyle}
    >
      {loading ? (
        <Loader aria-live="polite" />
      ) : (
        <>
          {icon && <span>{icon}</span>}
          {children}
        </>
      )}
    </button>
  );
};

export default Button;
