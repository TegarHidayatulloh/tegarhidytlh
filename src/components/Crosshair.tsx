import React from "react";

interface CrosshairProps {
  className?: string;
  size?: number;
}

export const Crosshair: React.FC<CrosshairProps> = ({ className = "", size = 20 }) => {
  return (
    <svg
      className={`cb-reticle ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M11.9951 0V24M24 11.995L0 11.995" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
};

export const Separator: React.FC<{ label?: string }> = ({ label }) => {
  return (
    <div className="cb-separator" role="separator">
      <Crosshair size={20} />
      <hr />
      {label && <span style={{ textTransform: "uppercase", fontSize: "0.75rem", letterSpacing: "0.1em", padding: "0 0.5rem" }}>{label}</span>}
      {label && <hr />}
      <Crosshair size={20} />
    </div>
  );
};
