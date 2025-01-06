import React from "react";

interface MobileIconProps {
  width?: number;
  height?: number;
  fill?: string;
}

const MobileIcon: React.FC<MobileIconProps> = ({
  width = 32,
  height = 32,
  fill = "white",
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g clip-path="url(#clip0_758_205)">
      <path
        d="M20.0001 0H12.0001C8.32406 0 5.33339 2.99067 5.33339 6.66667V25.3333C5.33339 29.0093 8.32406 32 12.0001 32H20.0001C23.6761 32 26.6667 29.0093 26.6667 25.3333V6.66667C26.6667 2.99067 23.6761 0 20.0001 0ZM17.3334 28H14.6667C13.9307 28 13.3334 27.4027 13.3334 26.6667C13.3334 25.9307 13.9307 25.3333 14.6667 25.3333H17.3334C18.0694 25.3333 18.6667 25.9307 18.6667 26.6667C18.6667 27.4027 18.0694 28 17.3334 28Z"
        fill={fill}
      />
    </g>
    <defs>
      <clipPath id="clip0_758_205">
        <rect width="32" height="32" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

export default MobileIcon;
