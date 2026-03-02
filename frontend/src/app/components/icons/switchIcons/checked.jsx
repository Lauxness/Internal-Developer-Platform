import React from "react";

const CheckedIcon = ({
  width = 20,
  height = 20,
  color = "white",
  strokeWidth = 1.5,
  ...props
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={20}
      height={20}
      viewBox="0 0 28 28"
      fill="none"
      {...props}
    >
      <path
        d="M4.53125 10L8.4375 13.9062L16.25 6.09375"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default CheckedIcon;
