import React from 'react'
import { NavLink } from "react-router-dom";

function Anchor({
    children,
    to,
    type = "button",
    variant = "primary",
    className = "",
    ...props
}) {
  const base =
    "inline-flex items-center justify-center transition duration-200 focus:outline-none font-raleway text-white cursor-pointer";

  const variants = {
    primary:
      "px-[36px] py-[16px] btn-primary text-[16px] rounded-[160px] border border-primary hover:text-primary hover:bg-white",
    secondary:
      "px-[24px] py-[16px] btn-gradient text-[16px] rounded-[160px]",
    iconBtn:
      "px-[7px] py-[7px] btn-primary text-[16px] rounded-[8px] border border-primary hover:text-primary hover:bg-white",
  };

  return (
    <NavLink
        to={to}
      type={type}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </NavLink>
  );
}

export default Anchor