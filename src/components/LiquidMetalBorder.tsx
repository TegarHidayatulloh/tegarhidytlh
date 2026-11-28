import React from "react";

interface LiquidMetalBorderProps {
  className?: string;
}

export const LiquidMetalBorder: React.FC<LiquidMetalBorderProps> = ({ className = "" }) => {
  return (
    <div
      className={`liquid-metal-border liquid-metal-css${className ? ` ${className}` : ""}`}
      aria-hidden="true"
    />
  );
};
